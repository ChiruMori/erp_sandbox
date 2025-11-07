import React, { useEffect, useState } from 'react';
import { 
  Card, 
  Select, 
  Table, 
  Button, 
  Space, 
  Tag, 
  Typography, 
  Row, 
  Col,
  Modal,
  message,
  Tabs
} from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import { useDecisionStore } from '../stores/decisionStore';
import { useAuthStore } from '../stores/authStore';
import type { ColumnsType } from 'antd/es/table';

const { Title, Text } = Typography;
const { Option } = Select;
const { TabPane } = Tabs;

interface DecisionRowData {
  key: string;
  decisionItem: string;
  personalValue: string | number;
  teammateAValue: string | number;
  teammateBValue: string | number;
  teamValue: string | number;
  unit?: string;
}

const DecisionList: React.FC = () => {
  const { user } = useAuthStore();
  const { 
    currentRound, 
    rounds, 
    personalDecision, 
    teamDecision, 
    operationLogs,
    isLoading,
    fetchRounds, 
    setCurrentRound, 
    copyPersonalToTeam,
    importDecision,
    submitTeamDecision
  } = useDecisionStore();
  
  const [selectedRoundId, setSelectedRoundId] = useState<string>('');
  const [activeTab, setActiveTab] = useState('demand');
  const [refreshing, setRefreshing] = useState(false);
  const [dataVersion, setDataVersion] = useState<number>(0); // 数据版本控制，用于触发重新渲染

  useEffect(() => {
    fetchRounds();
  }, [fetchRounds]);

  useEffect(() => {
    if (rounds.length > 0 && !selectedRoundId) {
      const currentInProgressRound = rounds.find(r => r.status === 'in-progress');
      const roundToSelect = currentInProgressRound || rounds[0];
      setSelectedRoundId(roundToSelect.id);
      setCurrentRound(roundToSelect.id);
    }
  }, [rounds, selectedRoundId, setCurrentRound]);

  const handleRoundChange = (roundId: string) => {
    setSelectedRoundId(roundId);
    setCurrentRound(roundId);
  };

  const handleRefreshData = async () => {
    setRefreshing(true);
    try {
      // 模拟API调用延迟
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 刷新状态并重新渲染数据
      setDataVersion(prev => {
        const newVersion = prev + 1;
        console.log('数据版本更新:', newVersion);
        return newVersion;
      });
      
      message.success('数据已刷新');
    } catch {
      message.error('刷新数据失败');
    } finally {
      setRefreshing(false);
    }
  };

  const handleCopyToTeam = () => {
    Modal.confirm({
      title: '确认复制决策',
      content: '将您的个人决策复制到团队决策区？覆盖后不可恢复',
      okText: '确认',
      cancelText: '取消',
      onOk: async () => {
        try {
          await copyPersonalToTeam();
          message.success('已复制到团队决策区');
        } catch (error) {
          message.error(error instanceof Error ? error.message : '复制失败');
        }
      }
    });
  };

  const handleImport = (sourceId: string) => {
    Modal.confirm({
      title: '确认导入决策',
      content: '导入后将覆盖您的个人决策，是否继续？',
      okText: '确认',
      cancelText: '取消',
      onOk: async () => {
        try {
          await importDecision(sourceId);
          message.success('决策导入成功');
        } catch (error) {
          message.error(error instanceof Error ? error.message : '导入失败');
        }
      }
    });
  };

  const handleSubmitTeam = () => {
    Modal.confirm({
      title: '确认提交团队决策',
      content: '确认提交团队决策？截止后不可修改',
      okText: '确认提交',
      cancelText: '取消',
      onOk: async () => {
        try {
          await submitTeamDecision();
          message.success('团队决策已提交');
        } catch (error) {
          message.error(error instanceof Error ? error.message : '提交失败');
        }
      }
    });
  };

  // 模拟决策数据
  const getDemandDecisionData = (): DecisionRowData[] => {
    if (!personalDecision) return [];
    
    const { demand } = personalDecision.data;
    return [
      {
        key: '1',
        decisionItem: '上回合总需求',
        personalValue: demand.lastRoundTotalDemand,
        teammateAValue: 1000,
        teammateBValue: 1000,
        teamValue: 1000,
        unit: '千件'
      },
      {
        key: '2',
        decisionItem: '市场增长率',
        personalValue: demand.marketGrowthRate,
        teammateAValue: 6.0,
        teammateBValue: 4.5,
        teamValue: 5.5,
        unit: '%'
      }
    ];
  };

  const getProductionDecisionData = (): DecisionRowData[] => {
    if (!personalDecision) return [];
    
    return [
      {
        key: '1',
        decisionItem: '美国-生产线1技术',
        personalValue: 'ICE',
        teammateAValue: 'ICE',
        teammateBValue: 'HYBRID',
        teamValue: 'ICE'
      },
      {
        key: '2',
        decisionItem: '产能分配',
        personalValue: 200,
        teammateAValue: 180,
        teammateBValue: 220,
        teamValue: 200,
        unit: '千件'
      },
      {
        key: '3',
        decisionItem: '外包产能',
        personalValue: 100,
        teammateAValue: 80,
        teammateBValue: 120,
        teamValue: 100,
        unit: '千件'
      }
    ];
  };

  const getFinanceDecisionData = (): DecisionRowData[] => {
    if (!personalDecision) return [];
    
    const { finance } = personalDecision.data;
    return [
      {
        key: '1',
        decisionItem: '长期债务变动',
        personalValue: finance.longTermDebt.changeAmount,
        teammateAValue: 0,
        teammateBValue: 5000,
        teamValue: 0,
        unit: '千USD'
      },
      {
        key: '2',
        decisionItem: '发行股票',
        personalValue: finance.equity.issueShares,
        teammateAValue: 0,
        teammateBValue: 100,
        teamValue: 0,
        unit: '千股'
      },
      {
        key: '3',
        decisionItem: '每股股息',
        personalValue: finance.dividend.dividendPerShare,
        teammateAValue: 1.0,
        teammateBValue: 1.5,
        teamValue: 1.2,
        unit: 'USD'
      }
    ];
  };

  const getDecisionDataByTab = () => {
    switch (activeTab) {
      case 'demand':
        return getDemandDecisionData();
      case 'production':
        return getProductionDecisionData();
      case 'finance':
        return getFinanceDecisionData();
      default:
        return [];
    }
  };

  const columns: ColumnsType<DecisionRowData> = [
    {
      title: '决策项目',
      dataIndex: 'decisionItem',
      key: 'decisionItem',
      width: 200,
      fixed: 'left'
    },
    {
      title: (
        <span style={{ color: '#1890ff' }}>
          个人决策<br />
          <small>({user?.name})</small>
        </span>
      ),
      dataIndex: 'personalValue',
      key: 'personalValue',
      width: 120,
      render: (value, record) => (
        <span style={{ fontWeight: 'bold' }}>
          {value} {record.unit || ''}
        </span>
      )
    },
    {
      title: (
        <span style={{ color: '#666' }}>
          队友A决策<br />
          <small>(见智)</small>
        </span>
      ),
      dataIndex: 'teammateAValue',
      key: 'teammateAValue',
      width: 120,
      render: (value, record) => (
        <span style={{ color: '#666' }}>
          {value} {record.unit || ''}
        </span>
      )
    },
    {
      title: (
        <span style={{ color: '#666' }}>
          队友B决策<br />
          <small>(研发)</small>
        </span>
      ),
      dataIndex: 'teammateBValue',
      key: 'teammateBValue',
      width: 120,
      render: (value, record) => (
        <span style={{ color: '#666' }}>
          {value} {record.unit || ''}
        </span>
      )
    },
    {
      title: (
        <span style={{ color: '#52c41a' }}>
          团队决策
        </span>
      ),
      dataIndex: 'teamValue',
      key: 'teamValue',
      width: 120,
      render: (value, record) => (
        <span style={{ fontWeight: 'bold', color: '#52c41a' }}>
          {value} {record.unit || ''}
        </span>
      )
    }
  ];

  const canModifyCurrentRound = currentRound?.canModify && currentRound?.status === 'in-progress';
  const isTeamManager = user?.role === 'manager';

  return (
    <div key={`decision-list-${dataVersion}`}>
      <Row justify="space-between" align="middle" style={{ marginBottom: '24px' }}>
        <Col>
          <Title level={2}>决策列表</Title>
        </Col>
        <Col>
          <Space>
            <Select
              style={{ width: 200 }}
              placeholder="选择回合"
              value={selectedRoundId}
              onChange={handleRoundChange}
              loading={isLoading}
            >
              {rounds.map(round => (
                <Option key={round.id} value={round.id}>
                  {round.name}
                  {round.status === 'in-progress' && <Tag color="blue" style={{ marginLeft: 8 }}>进行中</Tag>}
                  {round.status === 'ended' && <Tag color="gray" style={{ marginLeft: 8 }}>已结束</Tag>}
                </Option>
              ))}
            </Select>
          </Space>
        </Col>
      </Row>

      {/* 图例说明 */}
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={24} align="middle">
          <Col>
            <Text strong>图例说明：</Text>
          </Col>
          <Col>
            <Tag color="blue">蓝色：个人决策区</Tag>
          </Col>
          <Col>
            <Tag color="green">绿色：团队决策区</Tag>
          </Col>
          <Col>
            <Tag color="orange">橙色：有未保存修改</Tag>
          </Col>
          <Col>
            <Tag color="gray">灰色：其他成员决策区</Tag>
          </Col>
        </Row>
      </Card>

      {/* 操作按钮 */}
      <Card style={{ marginBottom: '16px' }}>
        <Space>
          <Button 
            icon={<ReloadOutlined />}
            onClick={handleRefreshData}
            loading={refreshing}
          >
            刷新数据
          </Button>
          
          <Button 
            type="primary"
            onClick={handleCopyToTeam}
            disabled={!canModifyCurrentRound || !personalDecision}
            loading={isLoading}
          >
            保存为小组决策
          </Button>
          
          <Button
            onClick={() => handleImport('teammate-1')}
            disabled={!canModifyCurrentRound}
            loading={isLoading}
          >
            导入队友决策
          </Button>
          
          {isTeamManager && (
            <Button
              type="primary"
              danger
              onClick={handleSubmitTeam}
              disabled={!canModifyCurrentRound || teamDecision?.status === 'submitted'}
              loading={isLoading}
            >
              提交团队决策
            </Button>
          )}
        </Space>
      </Card>

      {/* 决策数据表格 */}
      <Card>
        <Tabs activeKey={activeTab} onChange={setActiveTab}>
          <TabPane tab="需求决策" key="demand">
            <Table
              columns={columns}
              dataSource={getDecisionDataByTab()}
              pagination={false}
              scroll={{ x: 800 }}
              size="middle"
            />
          </TabPane>
          
          <TabPane tab="生产决策" key="production">
            <Table
              columns={columns}
              dataSource={getDecisionDataByTab()}
              pagination={false}
              scroll={{ x: 800 }}
              size="middle"
            />
          </TabPane>
          
          <TabPane tab="财务决策" key="finance">
            <Table
              columns={columns}
              dataSource={getDecisionDataByTab()}
              pagination={false}
              scroll={{ x: 800 }}
              size="middle"
            />
          </TabPane>
        </Tabs>
      </Card>

      {/* 操作日志 */}
      {operationLogs.length > 0 && (
        <Card title="操作日志" style={{ marginTop: '24px' }}>
          <Table
            dataSource={operationLogs.map(log => ({ ...log, key: log.id }))}
            columns={[
              {
                title: '操作时间',
                dataIndex: 'timestamp',
                key: 'timestamp',
                render: (time: string) => new Date(time).toLocaleString()
              },
              {
                title: '操作人',
                dataIndex: 'operator',
                key: 'operator'
              },
              {
                title: '操作类型',
                dataIndex: 'type',
                key: 'type',
                render: (type: string) => {
                  const typeMap = {
                    copy_personal_to_team: '复制个人到团队',
                    import_decision: '导入决策',
                    submit_team_decision: '提交团队决策'
                  };
                  return typeMap[type as keyof typeof typeMap] || type;
                }
              },
              {
                title: '操作内容',
                dataIndex: 'content',
                key: 'content'
              },
              {
                title: '备份',
                dataIndex: 'backupLink',
                key: 'backupLink',
                render: (link: string) => link ? (
                  <Button type="link" size="small">查看备份</Button>
                ) : null
              }
            ]}
            pagination={false}
            size="small"
          />
        </Card>
      )}
    </div>
  );
};

export default DecisionList;
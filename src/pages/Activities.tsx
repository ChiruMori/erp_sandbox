import React, { useState, useEffect, useCallback } from 'react';
import { 
  Card, 
  Table, 
  Select, 
  Button, 
  Typography, 
  Tag,
  DatePicker,
  Row,
  Col
} from 'antd';
import { ReloadOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title } = Typography;
const { Option } = Select;
const { RangePicker } = DatePicker;

interface Activity {
  id: string;
  type: string;
  user: string;
  action: string;
  time: string;
  status: 'success' | 'warning' | 'info' | 'error';
  details?: string;
}

const Activities: React.FC = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [filterType, setFilterType] = useState<string>('all');
  const [filterRound, setFilterRound] = useState<string>('all');

  // Mock数据生成函数
  const generateMockActivities = (): Activity[] => {
    const types = ['决策提交', '决策保存', '结果查看', '论坛发帖', '团队协作'];
    const users = ['张三', '李四', '王五', '浓墨', '见智'];
    const statuses: ('success' | 'warning' | 'info' | 'error')[] = ['success', 'warning', 'info', 'error'];
    
    return Array.from({ length: 50 }, (_, i) => ({
      id: `activity_${i + 1}`,
      type: types[Math.floor(Math.random() * types.length)],
      user: users[Math.floor(Math.random() * users.length)],
      action: `${types[Math.floor(Math.random() * types.length)]}（回合 ${Math.floor(Math.random() * 5) + 1}）`,
      time: dayjs().subtract(Math.floor(Math.random() * 30), 'day').format('YYYY-MM-DD HH:mm:ss'),
      status: statuses[Math.floor(Math.random() * statuses.length)],
      details: Math.random() > 0.5 ? `详细信息：${Math.random() > 0.5 ? '操作成功完成' : '需要注意的提醒'}` : undefined
    }));
  };

  // 加载活动数据
  const loadActivities = useCallback(() => {
    setLoading(true);
    // 模拟API调用
    setTimeout(() => {
      const newActivities = generateMockActivities();
      setActivities(newActivities);
      setLoading(false);
    }, 500);
  }, []);

  useEffect(() => {
    loadActivities();
  }, [loadActivities]);

  // 刷新数据
  const handleRefresh = () => {
    loadActivities();
  };

  // 过滤活动数据
  const filteredActivities = activities.filter(activity => {
    if (filterType !== 'all' && !activity.action.includes(filterType)) {
      return false;
    }
    if (filterRound !== 'all' && !activity.action.includes(`回合 ${filterRound}`)) {
      return false;
    }
    return true;
  });

  const columns = [
    {
      title: '时间',
      dataIndex: 'time',
      key: 'time',
      width: 180,
      sorter: (a: Activity, b: Activity) => dayjs(a.time).unix() - dayjs(b.time).unix(),
    },
    {
      title: '操作人',
      dataIndex: 'user',
      key: 'user',
      width: 100,
    },
    {
      title: '操作类型',
      dataIndex: 'type',
      key: 'type',
      width: 120,
      render: (type: string) => {
        const colors: Record<string, string> = {
          '决策提交': 'green',
          '决策保存': 'blue',
          '结果查看': 'purple',
          '论坛发帖': 'orange',
          '团队协作': 'cyan'
        };
        return <Tag color={colors[type] || 'default'}>{type}</Tag>;
      }
    },
    {
      title: '操作内容',
      dataIndex: 'action',
      key: 'action',
      ellipsis: true,
    },
    {
      title: '状态',
      dataIndex: 'status',
      key: 'status',
      width: 100,
      render: (status: string) => {
        const statusMap: Record<string, { color: string; text: string }> = {
          success: { color: 'success', text: '成功' },
          warning: { color: 'warning', text: '警告' },
          info: { color: 'processing', text: '进行中' },
          error: { color: 'error', text: '失败' }
        };
        const config = statusMap[status] || statusMap.info;
        return <Tag color={config.color}>{config.text}</Tag>;
      }
    }
  ];

  return (
    <div style={{ padding: '24px' }}>
      <Title level={2}>活动历史</Title>
      
      <Card style={{ marginBottom: '16px' }}>
        <Row gutter={16} align="middle">
          <Col>
            <span>筛选条件：</span>
          </Col>
          <Col>
            <Select
              value={filterType}
              onChange={setFilterType}
              style={{ width: 120 }}
              placeholder="操作类型"
            >
              <Option value="all">全部类型</Option>
              <Option value="决策提交">决策提交</Option>
              <Option value="决策保存">决策保存</Option>
              <Option value="结果查看">结果查看</Option>
              <Option value="论坛发帖">论坛发帖</Option>
              <Option value="团队协作">团队协作</Option>
            </Select>
          </Col>
          <Col>
            <Select
              value={filterRound}
              onChange={setFilterRound}
              style={{ width: 120 }}
              placeholder="回合筛选"
            >
              <Option value="all">全部回合</Option>
              <Option value="1">回合 1</Option>
              <Option value="2">回合 2</Option>
              <Option value="3">回合 3</Option>
              <Option value="4">回合 4</Option>
              <Option value="5">回合 5</Option>
            </Select>
          </Col>
          <Col>
            <RangePicker 
              placeholder={['开始时间', '结束时间']}
              style={{ width: 240 }}
            />
          </Col>
          <Col>
            <Button 
              type="primary" 
              icon={<ReloadOutlined />} 
              onClick={handleRefresh}
              loading={loading}
            >
              刷新
            </Button>
          </Col>
        </Row>
      </Card>

      <Card>
        <Table
          columns={columns}
          dataSource={filteredActivities}
          rowKey="id"
          loading={loading}
          pagination={{
            pageSize: 20,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `第 ${range[0]}-${range[1]} 条，共 ${total} 条记录`
          }}
          expandable={{
            expandedRowRender: (record: Activity) => (
              <div style={{ margin: 0 }}>
                <p><strong>详细信息：</strong>{record.details || '无额外信息'}</p>
              </div>
            ),
            rowExpandable: (record: Activity) => !!record.details,
          }}
        />
      </Card>
    </div>
  );
};

export default Activities;
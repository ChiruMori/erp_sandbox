import React, { useState } from 'react';
import { 
  Card, 
  Select, 
  Button, 
  Typography, 
  Tabs, 
  Table, 
  Row, 
  Col,
  Space,
  Statistic,
  message
} from 'antd';
import { DownloadOutlined, PrinterOutlined, FileTextOutlined, ReloadOutlined } from '@ant-design/icons';
import { Column } from '@ant-design/charts';

const { Title, Text } = Typography;
const { Option } = Select;

// 定义表格数据接口
interface IncomeItem {
  key: string;
  item: string;
  amount: number;
  unit: string;
  highlight?: boolean;
  type?: string;
}

interface BalanceItem {
  key: string;
  item: string;
  current: number;
  previous: number;
  unit: string;
  highlight?: boolean;
}



const Results: React.FC = () => {
  const [selectedMarket, setSelectedMarket] = useState<string>('market-a');
  const [selectedRound, setSelectedRound] = useState<string>('round-3');
  const [loading, setLoading] = useState(false);
  const [dataVersion, setDataVersion] = useState(0);

  const handleDownloadExcel = () => {
    message.info('Excel文件下载功能开发中...');
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSlideshow = () => {
    message.info('幻灯片功能开发中...');
  };

  // 刷新数据函数
  const handleRefreshData = async () => {
    setLoading(true);
    message.loading('正在刷新数据...', 1);
    
    // 模拟API调用
    setTimeout(() => {
      setDataVersion(prev => prev + 1);
      setLoading(false);
      message.success('数据已更新！部分指标有所变化');
    }, 1500);
  };

  // 损益表数据 - 基于dataVersion动态生成
  const generateRandomVariation = (baseValue: number, version: number) => {
    const seed = version * 0.1;
    return Math.round(baseValue * (0.95 + (Math.sin(seed) + 1) * 0.1));
  };

  const incomeStatementData = [
    { key: '1', item: '销售额', amount: generateRandomVariation(5800, dataVersion), unit: '千USD' },
    { key: '2', item: '可变生产成本', amount: generateRandomVariation(3200, dataVersion), unit: '千USD' },
    { key: '3', item: '功能成本', amount: generateRandomVariation(450, dataVersion), unit: '千USD' },
    { key: '4', item: '广告费用', amount: generateRandomVariation(330, dataVersion), unit: '千USD' },
    { key: '5', item: '折旧', amount: generateRandomVariation(180, dataVersion), unit: '千USD' },
    { key: '6', item: '利息支出', amount: generateRandomVariation(120, dataVersion), unit: '千USD' },
    { key: '7', item: '税前利润', amount: generateRandomVariation(1520, dataVersion), unit: '千USD', highlight: true },
    { key: '8', item: '所得税', amount: generateRandomVariation(270, dataVersion), unit: '千USD' },
    { key: '9', item: '净利润', amount: generateRandomVariation(1250, dataVersion), unit: '千USD', highlight: true, type: 'success' }
  ];

  // 资产负债表数据
  const balanceSheetData = [
    { key: '1', item: '固定资产', current: 12500, previous: 11250, unit: '千USD' },
    { key: '2', item: '应收账款', current: 1160, previous: 1276, unit: '千USD' },
    { key: '3', item: '现金及等价物', current: 3200, previous: 2560, unit: '千USD' },
    { key: '4', item: '总资产', current: 16860, previous: 15086, unit: '千USD', highlight: true },
    { key: '5', item: '股东权益', current: 9280, previous: 8816, unit: '千USD', highlight: true },
    { key: '6', item: '长期债务', current: 5500, previous: 5238, unit: '千USD' },
    { key: '7', item: '短期债务', current: 1200, previous: 1000, unit: '千USD' }
  ];

  // 市场报表数据
  const marketReportData = [
    {
      key: '1',
      region: '美国',
      technology: '内燃机',
      marketShare: 23.5,
      salesVolume: 245,
      price: 28500,
      advertising: 1250
    },
    {
      key: '2',
      region: '美国',
      technology: '混合动力',
      marketShare: 18.2,
      salesVolume: 189,
      price: 32000,
      advertising: 980
    },
    {
      key: '3',
      region: '欧洲',
      technology: '电动',
      marketShare: 15.8,
      salesVolume: 156,
      price: 35000,
      advertising: 1100
    }
  ];

  const incomeColumns = [
    {
      title: '项目',
      dataIndex: 'item',
      key: 'item',
      render: (text: string, record: IncomeItem) => (
        <Text strong={record.highlight}>{text}</Text>
      )
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      align: 'right' as const,
      render: (amount: number, record: IncomeItem) => (
        <Text 
          strong={record.highlight}
          {...(record.type && record.type === 'success' ? { type: 'success' } : {})}
        >
          {amount?.toLocaleString()} {record.unit}
        </Text>
      )
    }
  ];

  const balanceColumns = [
    {
      title: '项目',
      dataIndex: 'item',
      key: 'item',
      render: (text: string, record: BalanceItem) => (
        <Text strong={record.highlight}>{text}</Text>
      )
    },
    {
      title: '期末',
      dataIndex: 'current',
      key: 'current',
      align: 'right' as const,
      render: (value: number, record: BalanceItem) => (
        <Text strong={record.highlight}>
          {value?.toLocaleString()} {record.unit}
        </Text>
      )
    },
    {
      title: '期初',
      dataIndex: 'previous',
      key: 'previous',
      align: 'right' as const,
      render: (value: number, record: BalanceItem) => `${value?.toLocaleString()} ${record.unit}`
    },
    {
      title: '变动',
      key: 'change',
      align: 'right' as const,
      render: (_: unknown, record: BalanceItem) => {
        const change = record.current - record.previous;
        const changePercent = ((change / record.previous) * 100).toFixed(1);
        return (
          <Text type={change >= 0 ? 'success' : 'danger'}>
            {change >= 0 ? '+' : ''}{change?.toLocaleString()} ({changePercent}%)
          </Text>
        );
      }
    }
  ];

  const marketColumns = [
    { title: '区域', dataIndex: 'region', key: 'region' },
    { title: '技术', dataIndex: 'technology', key: 'technology' },
    { 
      title: '市场份额（%）', 
      dataIndex: 'marketShare', 
      key: 'marketShare',
      render: (value: number) => `${value}%`
    },
    { 
      title: '销量（千件）', 
      dataIndex: 'salesVolume', 
      key: 'salesVolume' 
    },
    { 
      title: '售价（USD）', 
      dataIndex: 'price', 
      key: 'price',
      render: (value: number) => value?.toLocaleString()
    },
    { 
      title: '广告费用（千USD）', 
      dataIndex: 'advertising', 
      key: 'advertising' 
    }
  ];

  // 销售额趋势图数据
  const salesTrendData = [
    { round: '回合1', type: '团队', value: 4500 },
    { round: '回合1', type: '市场Top3平均', value: 4200 },
    { round: '回合2', type: '团队', value: 5200 },
    { round: '回合2', type: '市场Top3平均', value: 4800 },
    { round: '回合3', type: '团队', value: 5800 },
    { round: '回合3', type: '市场Top3平均', value: 5100 }
  ];

  const salesConfig = {
    data: salesTrendData,
    xField: 'round',
    yField: 'value',
    seriesField: 'type',
    color: ['#1890ff', '#52c41a']
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Title level={2}>结果查看</Title>
        
        <Space>
          <Select
            value={selectedMarket}
            onChange={setSelectedMarket}
            style={{ width: 150 }}
          >
            <Option value="market-a">市场 A</Option>
            <Option value="market-b">市场 B</Option>
          </Select>

          <Select
            value={selectedRound}
            onChange={setSelectedRound}
            style={{ width: 150 }}
          >
            <Option value="practice-1">练习回合 1</Option>
            <Option value="practice-2">练习回合 2</Option>
            <Option value="practice-3">练习回合 3</Option>
            <Option value="round-1">回合 1</Option>
            <Option value="round-2">回合 2</Option>
            <Option value="round-3">回合 3</Option>
          </Select>

          <Button 
            icon={<ReloadOutlined />}
            onClick={handleRefreshData}
            loading={loading}
          >
            刷新数据
          </Button>

          <Button 
            icon={<DownloadOutlined />}
            onClick={handleDownloadExcel}
          >
            导出Excel
          </Button>

          <Button 
            icon={<PrinterOutlined />}
            onClick={handlePrint}
          >
            打印
          </Button>

          <Button 
            icon={<FileTextOutlined />}
            onClick={handleSlideshow}
          >
            幻灯片
          </Button>
        </Space>
      </div>

      {/* 核心指标概览 */}
      <Card style={{ marginBottom: '24px' }}>
        <Row gutter={16}>
          <Col span={6}>
            <Statistic 
              title="累计股东回报率" 
              value={28.21} 
              precision={2}
              suffix="%" 
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="销售利润率" 
              value={21.6} 
              precision={1}
              suffix="%" 
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="市场份额" 
              value={23.5} 
              precision={1}
              suffix="%" 
              valueStyle={{ color: '#faad14' }}
            />
          </Col>
          <Col span={6}>
            <Statistic 
              title="净利润" 
              value={1250} 
              suffix="千USD" 
              valueStyle={{ color: '#f5222d' }}
            />
          </Col>
        </Row>
      </Card>

      <Tabs defaultActiveKey="income">
        {/* 损益表 */}
        <Tabs.TabPane tab="损益表" key="income">
          <Row gutter={24}>
            <Col span={12}>
              <Card title="损益表">
                <Table
                  columns={incomeColumns}
                  dataSource={incomeStatementData}
                  pagination={false}
                  size="middle"
                />
              </Card>
            </Col>
            
            <Col span={12}>
              <Card title="销售额趋势">
                <Column {...salesConfig} height={300} />
              </Card>
            </Col>
          </Row>

          {/* 区域损益明细 */}
          <Card title="区域损益明细" style={{ marginTop: '24px' }}>
            <Row gutter={16}>
              <Col span={8}>
                <Statistic title="美国" value={2800} suffix="千USD" />
              </Col>
              <Col span={8}>
                <Statistic title="欧洲" value={1950} suffix="千USD" />
              </Col>
              <Col span={8}>
                <Statistic title="亚洲" value={1050} suffix="千USD" />
              </Col>
            </Row>
          </Card>
        </Tabs.TabPane>

        {/* 资产负债表 */}
        <Tabs.TabPane tab="资产负债表" key="balance">
          <Row gutter={24}>
            <Col span={16}>
              <Card title="资产负债表">
                <Table
                  columns={balanceColumns}
                  dataSource={balanceSheetData}
                  pagination={false}
                  size="middle"
                />
              </Card>
            </Col>

            <Col span={8}>
              <Card title="关键比率">
                <div style={{ marginBottom: '16px' }}>
                  <Text strong>权益比率：</Text>
                  <Text>55.1%</Text>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <Text strong>资产负债率：</Text>
                  <Text>44.9%</Text>
                </div>
                <div>
                  <Text strong>流动比率：</Text>
                  <Text>1.85</Text>
                </div>
              </Card>

              <Card title="财务健康度" style={{ marginTop: '16px' }}>
                <div style={{ padding: '16px', background: '#f6ffed', borderRadius: '4px' }}>
                  <Text type="success" strong>良好</Text>
                  <br />
                  <Text type="secondary" style={{ fontSize: '12px' }}>
                    权益比率适中，现金流稳定
                  </Text>
                </div>
              </Card>
            </Col>
          </Row>
        </Tabs.TabPane>

        {/* 市场报表 */}
        <Tabs.TabPane tab="市场报表" key="market">
          <Row gutter={24}>
            <Col span={16}>
              <Card title="市场表现">
                <Table
                  columns={marketColumns}
                  dataSource={marketReportData}
                  pagination={false}
                />
              </Card>
            </Col>

            <Col span={8}>
              <Card title="竞争分析">
                <div style={{ marginBottom: '16px' }}>
                  <Text strong>市场排名：</Text>
                  <Text type="success">2 / 8</Text>
                </div>
                <div style={{ marginBottom: '16px' }}>
                  <Text strong>领先优势：</Text>
                  <Text>+3.2%</Text>
                </div>
                <div>
                  <Text strong>平均售价排名：</Text>
                  <Text>4 / 8</Text>
                </div>
              </Card>
            </Col>
          </Row>
        </Tabs.TabPane>
      </Tabs>
    </div>
  );
};

export default Results;
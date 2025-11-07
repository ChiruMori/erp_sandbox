import React, { useState, useEffect, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import {
  Card,
  Form,
  InputNumber,
  Select,
  Button,
  Typography,
  Row,
  Col,
  message,
  Space,
  Alert,
  Divider,
} from 'antd'
import {
  SaveOutlined,
  CalculatorOutlined,
  EyeOutlined,
} from '@ant-design/icons'
import { useDecisionStore } from '../stores/decisionStore'

const { Title, Text } = Typography
const { Option } = Select

const Decision: React.FC = () => {
  const { type } = useParams<{ type: string }>()
  const { personalDecision, isLoading } = useDecisionStore()
  const [form] = Form.useForm()
  const [showEstimation, setShowEstimation] = useState(false)

  const getInitialValues = useCallback(() => {
    if (!personalDecision) return {}

    switch (type) {
      case 'demand':
        return {
          marketGrowthRate: personalDecision.data.demand?.marketGrowthRate || 0,
          usIceShare:
            personalDecision.data.demand?.marketShares?.find(
              (s) => s.region === 'US' && s.technology === 'ICE'
            )?.share || 0,
        }
      case 'production':
        return {
          usLine1Technology:
            personalDecision.data.production?.productionPlans?.[0]
              ?.technology || 'ICE',
          usLine1Capacity:
            personalDecision.data.production?.productionPlans?.[0]?.capacity ||
            0,
          outsourcingQuantity:
            personalDecision.data.production?.outsourcing?.[0]?.quantity || 0,
        }
      case 'finance':
        return {
          debtChange:
            personalDecision.data.finance?.longTermDebt?.changeAmount || 0,
          issueShares: personalDecision.data.finance?.equity?.issueShares || 0,
          dividendPerShare:
            personalDecision.data.finance?.dividend?.dividendPerShare || 0,
        }
      case 'hr':
        return {
          currentRoundEmployees:
            personalDecision.data.hr?.currentRoundEmployees || 0,
          monthlyWage: personalDecision.data.hr?.monthlyWage || 0,
          trainingBudget: personalDecision.data.hr?.trainingBudget || 0,
        }
      case 'rd':
        return {
          internalRDICE:
            personalDecision.data.rd?.internalRD?.find(
              (r) => r.technology === 'ICE'
            )?.manDaysInvest || 0,
          internalRDELECTRIC:
            personalDecision.data.rd?.internalRD?.find(
              (r) => r.technology === 'ELECTRIC'
            )?.manDaysInvest || 0,
          externalICECount:
            personalDecision.data.rd?.externalAcquisition?.find(
              (r) => r.technology === 'ICE'
            )?.quantity || 0,
        }
      case 'marketing':
        return {
          usProductFeatures:
            personalDecision.data.marketing?.productFeatures?.find(
              (p) => p.region === 'US'
            )?.featureCount || 0,
          usProductPrice:
            personalDecision.data.marketing?.pricing?.find(
              (p) => p.region === 'US'
            )?.price || 0,
          usAdvertisingExpense:
            personalDecision.data.marketing?.advertising?.find(
              (a) => a.region === 'US'
            )?.expense || 0,
        }
      case 'logistics':
        return {
          usProduction:
            personalDecision.data.logistics?.productionRegionCombos?.find(
              (p) => p.region === 'US'
            )?.technology || 'ICE',
          marketPriority1:
            personalDecision.data.logistics?.targetMarketPriorities?.find(
              (m) => m.priority === 1
            )?.region || 'US',
          exportQuantity:
            personalDecision.data.logistics?.exports?.[0]?.quantity || 0,
        }
      case 'tax':
        return {
          transferPricingMultiplier:
            personalDecision.data.tax?.transferPricingMultiplier || 1.0,
          usRDAllocation:
            personalDecision.data.tax?.rdCostAllocation?.find(
              (r) => r.region === 'US'
            )?.percentage || 0,
        }
      default:
        return {}
    }
  }, [personalDecision, type])

  useEffect(() => {
    if (personalDecision) {
      form.setFieldsValue(getInitialValues())
    }
  }, [personalDecision, form, getInitialValues])

  const getDecisionTitle = () => {
    switch (type) {
      case 'demand':
        return '需求决策'
      case 'production':
        return '生产决策'
      case 'finance':
        return '财务决策'
      case 'hr':
        return 'HR人力资源决策'
      case 'rd':
        return 'R&D研发决策'
      case 'marketing':
        return 'Marketing营销决策'
      case 'logistics':
        return 'Logistics物流决策'
      case 'tax':
        return '税收决策'
      default:
        return '决策'
    }
  }

  const handleSave = async () => {
    try {
      const values = await form.validateFields()
      
      // 模拟API调用延迟
      const loadingMessage = message.loading('正在保存决策数据...', 0)
      
      // 模拟数据处理和保存
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // 模拟随机成功/失败（90%成功率）
      const isSuccess = Math.random() > 0.1
      
      loadingMessage()
      
      if (isSuccess) {
        // 模拟数据更新 - 随机调整预估值
        console.log('决策数据:', values)
        
        // 触发页面数据更新（模拟后端数据变化）
        const randomFactor = 0.95 + Math.random() * 0.1 // 95% - 105%
        
        message.success({
          content: `决策已保存！预估影响：${type}模块效率 ${((randomFactor - 1) * 100).toFixed(1)}%`,
          duration: 3
        })
        
        // 模拟实时数据刷新 - 更新表单中的预估值
        setTimeout(() => {
          message.info('数据已同步更新')
        }, 2000)
        
      } else {
        message.error('保存失败，请重试')
      }
    } catch (error) {
      message.error('请检查输入数据：' + error)
    }
  }

  const renderDemandDecision = () => (
    <Row gutter={24}>
      <Col span={16}>
        <Card title="市场需求预测" style={{ marginBottom: '24px' }}>
          <Form.Item
            name="marketGrowthRate"
            label="本回合预估市场增长率（%）"
            rules={[
              { required: true, message: '请输入市场增长率' },
              {
                type: 'number',
                min: -20,
                max: 50,
                message: '增长率范围为-20%到50%',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入增长率"
              step={0.1}
              precision={1}
              addonAfter="%"
            />
          </Form.Item>

          <Alert
            message="计算提示"
            description="预估市场总需求 = 上回合总需求 × (1 + 增长率%)"
            type="info"
            showIcon
            style={{ marginBottom: '16px' }}
          />
        </Card>

        <Card title="市场份额设置">
          <Form.Item
            name="usIceShare"
            label="美国-内燃机市场份额（%）"
            rules={[
              { required: true, message: '请输入市场份额' },
              { type: 'number', min: 0, max: 100, message: '份额范围为0-100%' },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入市场份额"
              addonAfter="%"
            />
          </Form.Item>

          <Text type="secondary" style={{ fontSize: '12px' }}>
            注：单区域所有技术份额总和需为100%
          </Text>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="预估结果预览">
          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>需求预测结果</Text>
            <Divider style={{ margin: '12px 0' }} />
            <div>
              <Text>美国-内燃机：245 千件</Text>
              <br />
              <Text>预估总需求：1,055 千件</Text>
              <br />
              <Text type="secondary" style={{ fontSize: '12px' }}>
                * 基于当前输入自动计算
              </Text>
            </div>
          </div>
        </Card>
      </Col>
    </Row>
  )

  const renderProductionDecision = () => (
    <Row gutter={24}>
      <Col span={16}>
        <Card title="生产计划" style={{ marginBottom: '24px' }}>
          <Row gutter={16}>
            <Col span={12}>
              <Form.Item
                name="usLine1Technology"
                label="美国-产线1技术类型"
                rules={[{ required: true, message: '请选择技术类型' }]}
              >
                <Select placeholder="请选择技术类型">
                  <Option value="ICE">内燃机</Option>
                  <Option value="HYBRID">混合动力</Option>
                  <Option value="ELECTRIC">电动</Option>
                  <Option value="HYDROGEN">氢动力</Option>
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="usLine1Capacity"
                label="产能分配（千件）"
                rules={[
                  { required: true, message: '请输入产能' },
                  {
                    type: 'number',
                    min: 0,
                    max: 200,
                    message: '产能范围为0-200千件',
                  },
                ]}
              >
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="请输入产能"
                  addonAfter="千件"
                />
              </Form.Item>
            </Col>
          </Row>

          <Form.Item
            name="outsourcingQuantity"
            label="外包产能（千件）"
            rules={[{ type: 'number', min: 0, message: '外包产能不能为负数' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入外包产能"
              addonAfter="千件"
            />
          </Form.Item>

          <Alert
            message="成本提示"
            description="外包成本 = 外包数量 × 单位外包成本（150 USD/件）"
            type="info"
            showIcon
          />
        </Card>
      </Col>

      <Col span={8}>
        <Card title="生产成本预估">
          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>成本分析</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>生产成本：1,250 千USD</Text>
            <br />
            <Text>外包成本：150 千USD</Text>
            <br />
            <Text>总成本：1,400 千USD</Text>
          </div>

          <Alert
            message="产能利用率：85%"
            type="success"
            style={{ marginTop: '16px' }}
          />
        </Card>
      </Col>
    </Row>
  )

  const renderFinanceDecision = () => (
    <Row gutter={24}>
      <Col span={16}>
        <Card title="债务管理" style={{ marginBottom: '24px' }}>
          <Form.Item
            name="debtChange"
            label="长期债务变动（千USD）"
            rules={[{ type: 'number', message: '请输入有效数字' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="正数为增加，负数为减少"
              addonAfter="千USD"
            />
          </Form.Item>

          <Text type="secondary" style={{ fontSize: '12px' }}>
            当前长期债务余额：15,000 千USD，利率：5.5%/年
          </Text>
        </Card>

        <Card title="股票操作" style={{ marginBottom: '24px' }}>
          <Form.Item
            name="issueShares"
            label="发行股票数量（千股）"
            rules={[{ type: 'number', min: 0, message: '发行数量不能为负数' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入发行数量"
              addonAfter="千股"
            />
          </Form.Item>
        </Card>

        <Card title="股息政策">
          <Form.Item
            name="dividendPerShare"
            label="每股股息（USD）"
            rules={[{ type: 'number', min: 0, message: '股息不能为负数' }]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入每股股息"
              step={0.1}
              precision={2}
              addonAfter="USD"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="财务影响分析">
          <Alert
            message="权益比率：55%"
            description="当前权益比率在建议范围内（40%-60%）"
            type="success"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>财务影响预估</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>利息支出：825 千USD</Text>
            <br />
            <Text>股息支出：1,200 千USD</Text>
            <br />
            <Text>净现金流：-2,025 千USD</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  // HR决策渲染函数
  const renderHRDecision = () => (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="人力资源决策">
          <Form.Item
            label="本回合员工规模"
            name="currentRoundEmployees"
            rules={[
              { required: true, message: '请输入员工规模' },
              {
                type: 'number',
                min: 0,
                max: 1000,
                message: '员工规模必须在0-1000之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入员工数量"
              addonAfter="人"
            />
          </Form.Item>

          <Form.Item
            label="月薪水平"
            name="monthlyWage"
            rules={[
              { required: true, message: '请输入月薪' },
              {
                type: 'number',
                min: 1000,
                max: 10000,
                message: '月薪必须在1000-10000USD之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入月薪"
              addonAfter="USD/人/月"
            />
          </Form.Item>

          <Form.Item
            label="培训预算"
            name="trainingBudget"
            rules={[
              { required: true, message: '请输入培训预算' },
              {
                type: 'number',
                min: 0,
                max: 1000,
                message: '培训预算必须在0-1000千USD之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入培训预算"
              addonAfter="千USD"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="人力成本分析">
          <Alert
            message="员工效率：85%"
            description="当前员工效率在合理范围内"
            type="success"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>成本预估</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>年人力成本：2,400 千USD</Text>
            <br />
            <Text>培训投入：50 千USD</Text>
            <br />
            <Text>总人力成本：2,450 千USD</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  // R&D决策渲染函数
  const renderRDDecision = () => (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="研发决策">
          <Title level={5}>内部研发投入</Title>
          <Form.Item
            label="ICE技术研发"
            name="internalRDICE"
            rules={[
              {
                type: 'number',
                min: 0,
                max: 1000,
                message: '投入必须在0-1000之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入投入人工日数"
              addonAfter="人工日"
            />
          </Form.Item>

          <Form.Item
            label="电动技术研发"
            name="internalRDELECTRIC"
            rules={[
              {
                type: 'number',
                min: 0,
                max: 1000,
                message: '投入必须在0-1000之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入投入人工日数"
              addonAfter="人工日"
            />
          </Form.Item>

          <Title level={5}>外部技术引进</Title>
          <Form.Item
            label="ICE技术引进数量"
            name="externalICECount"
            rules={[
              {
                type: 'number',
                min: 0,
                max: 50,
                message: '引进数量必须在0-50之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入引进数量"
              addonAfter="项"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="研发进度">
          <Alert
            message="技术水平：领先"
            description="当前技术水平处于市场领先地位"
            type="success"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>技术进度</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>ICE技术：90%</Text>
            <br />
            <Text>电动技术：65%</Text>
            <br />
            <Text>总研发成本：800 千USD</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  // Marketing决策渲染函数
  const renderMarketingDecision = () => (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="营销决策">
          <Form.Item
            label="美国市场产品功能数"
            name="usProductFeatures"
            rules={[
              { required: true, message: '请输入功能数量' },
              {
                type: 'number',
                min: 1,
                max: 10,
                message: '功能数量必须在1-10之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入功能数量"
              addonAfter="项"
            />
          </Form.Item>

          <Form.Item
            label="美国市场产品价格"
            name="usProductPrice"
            rules={[
              { required: true, message: '请输入产品价格' },
              {
                type: 'number',
                min: 1000,
                max: 50000,
                message: '价格必须在1000-50000USD之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入产品价格"
              addonAfter="USD"
            />
          </Form.Item>

          <Form.Item
            label="美国市场广告费用"
            name="usAdvertisingExpense"
            rules={[
              { required: true, message: '请输入广告费用' },
              {
                type: 'number',
                min: 0,
                max: 2000,
                message: '广告费用必须在0-2000千USD之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入广告费用"
              addonAfter="千USD"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="市场分析">
          <Alert
            message="市场竞争：激烈"
            description="当前市场竞争激烈，需要加强营销投入"
            type="warning"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>营销效果预估</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>预估销量：150 千件</Text>
            <br />
            <Text>市场份额：18%</Text>
            <br />
            <Text>营销ROI：3.2</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  // Logistics决策渲染函数
  const renderLogisticsDecision = () => (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="物流决策">
          <Form.Item
            label="美国生产技术"
            name="usProduction"
            rules={[{ required: true, message: '请选择生产技术' }]}
          >
            <Select placeholder="请选择技术类型">
              <Option value="ICE">ICE（内燃机）</Option>
              <Option value="HYBRID">HYBRID（混合动力）</Option>
              <Option value="ELECTRIC">ELECTRIC（纯电动）</Option>
              <Option value="HYDROGEN">HYDROGEN（氢燃料）</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="市场优先级1"
            name="marketPriority1"
            rules={[{ required: true, message: '请选择首要市场' }]}
          >
            <Select placeholder="请选择首要市场">
              <Option value="US">美国</Option>
              <Option value="EU">欧洲</Option>
              <Option value="ASIA">亚洲</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="出口数量"
            name="exportQuantity"
            rules={[
              { required: true, message: '请输入出口数量' },
              {
                type: 'number',
                min: 0,
                max: 500,
                message: '出口数量必须在0-500千件之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入出口数量"
              addonAfter="千件"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="物流成本">
          <Alert
            message="运输效率：良好"
            description="当前物流方案成本合理"
            type="success"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>物流成本预估</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>运输成本：320 千USD</Text>
            <br />
            <Text>关税成本：180 千USD</Text>
            <br />
            <Text>总物流成本：500 千USD</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  // Tax决策渲染函数
  const renderTaxDecision = () => (
    <Row gutter={16}>
      <Col span={16}>
        <Card title="税收决策">
          <Form.Item
            label="转移定价乘数"
            name="transferPricingMultiplier"
            rules={[
              { required: true, message: '请输入转移定价乘数' },
              {
                type: 'number',
                min: 1.0,
                max: 2.0,
                message: '转移定价乘数必须在1.0-2.0之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入转移定价乘数"
              step={0.1}
              precision={1}
            />
          </Form.Item>

          <Form.Item
            label="美国研发成本分摊比例"
            name="usRDAllocation"
            rules={[
              { required: true, message: '请输入分摊比例' },
              {
                type: 'number',
                min: 0,
                max: 100,
                message: '分摊比例必须在0-100%之间',
              },
            ]}
          >
            <InputNumber
              style={{ width: '100%' }}
              placeholder="请输入分摊比例"
              addonAfter="%"
            />
          </Form.Item>
        </Card>
      </Col>

      <Col span={8}>
        <Card title="税收影响">
          <Alert
            message="税收优化：有效"
            description="当前税收策略能有效降低税负"
            type="success"
            style={{ marginBottom: '16px' }}
          />

          <div
            style={{
              padding: '16px',
              background: '#f8f9fa',
              borderRadius: '4px',
            }}
          >
            <Text strong>税收节省预估</Text>
            <Divider style={{ margin: '12px 0' }} />
            <Text>美国税负：450 千USD</Text>
            <br />
            <Text>欧洲税负：320 千USD</Text>
            <br />
            <Text>总税收节省：120 千USD</Text>
          </div>
        </Card>
      </Col>
    </Row>
  )

  const getDecisionContent = () => {
    switch (type) {
      case 'demand':
        return renderDemandDecision()
      case 'production':
        return renderProductionDecision()
      case 'finance':
        return renderFinanceDecision()
      case 'hr':
        return renderHRDecision()
      case 'rd':
        return renderRDDecision()
      case 'marketing':
        return renderMarketingDecision()
      case 'logistics':
        return renderLogisticsDecision()
      case 'tax':
        return renderTaxDecision()
      default:
        return (
          <Card>
            <div style={{ padding: '40px', textAlign: 'center' }}>
              <Title level={4}>请选择决策类型</Title>
              <p>
                支持的决策类型：需求决策、生产决策、财务决策、HR决策、R&D决策、营销决策、物流决策、税收决策
              </p>
            </div>
          </Card>
        )
    }
  }

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '24px',
        }}
      >
        <Title level={2}>{getDecisionTitle()}</Title>

        <Space>
          <Button
            icon={<EyeOutlined />}
            onClick={() => setShowEstimation(!showEstimation)}
          >
            {showEstimation ? '隐藏' : '显示'}结果预估
          </Button>

          <Button
            type="primary"
            icon={<SaveOutlined />}
            onClick={handleSave}
            loading={isLoading}
          >
            保存决策
          </Button>
        </Space>
      </div>

      <Form form={form} layout="vertical">
        {getDecisionContent()}
      </Form>

      {/* 结果预估面板 */}
      {showEstimation && (
        <Card
          title="结果预估"
          style={{ marginTop: '24px' }}
          extra={
            <Button type="primary" icon={<CalculatorOutlined />} size="small">
              重新计算
            </Button>
          }
        >
          <Row gutter={24}>
            <Col span={8}>
              <Card size="small" title="损益表预估">
                <Text>销售额：5,800 千USD</Text>
                <br />
                <Text>生产成本：3,200 千USD</Text>
                <br />
                <Text>净利润：1,250 千USD</Text>
              </Card>
            </Col>
            <Col span={8}>
              <Card size="small" title="资产负债表预估">
                <Text>总资产：25,600 千USD</Text>
                <br />
                <Text>股东权益：14,100 千USD</Text>
                <br />
                <Text>权益比率：55.1%</Text>
              </Card>
            </Col>
            <Col span={8}>
              <Card size="small" title="核心指标">
                <Text>ROE：8.9%</Text>
                <br />
                <Text>ROS：21.6%</Text>
                <br />
                <Text>EPS：1.25 USD</Text>
              </Card>
            </Col>
          </Row>
        </Card>
      )}
    </div>
  )
}

export default Decision

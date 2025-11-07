import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Row,
  Col,
  Card,
  Statistic,
  Typography,
  List,
  Tag,
  Button,
  Timeline,
  Badge,
} from 'antd'
import { DualAxes } from '@ant-design/charts'
import { useAuthStore } from '../stores/authStore'
import type { Activity, Task, Message, Notification } from '../types'

const { Title, Text } = Typography

const Dashboard: React.FC = () => {
  const navigate = useNavigate()
  const { user } = useAuthStore()
  const [activities, setActivities] = useState<Activity[]>([])
  const [tasks, setTasks] = useState<Task[]>([])
  const [messages, setMessages] = useState<Message[]>([])
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [metrics] = useState({
    cumulativeReturn: 28.21,
    marketShare: 15.6,
    netProfit: 2340,
    totalDividends: 1200,
  })

  useEffect(() => {
    // 模拟获取数据
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    // 这里应该是真实的API调用，现在使用模拟数据
    setActivities([
      {
        id: '1',
        type: 'decision_save',
        operator: '浓墨',
        operatorId: 'user-1',
        content: '保存个人决策（回合 3）',
        timestamp: '2025-11-07T14:30:00Z',
        status: 'success',
        roundId: 'round-3',
      },
      {
        id: '2',
        type: 'decision_submit',
        operator: '见智',
        operatorId: 'user-2',
        content: '提交团队决策（回合 2）',
        timestamp: '2025-11-06T16:45:00Z',
        status: 'success',
        roundId: 'round-2',
      },
      {
        id: '3',
        type: 'decision_submit',
        operator: '见智',
        operatorId: 'user-2',
        content: '提交个人决策（回合 2）',
        timestamp: '2025-11-05T16:03:00Z',
        status: 'success',
        roundId: 'round-2',
      },
      {
        id: '4',
        type: 'decision_submit',
        operator: '见智',
        operatorId: 'user-2',
        content: '提交个人决策（回合 2）',
        timestamp: '2025-11-05T12:49:00Z',
        status: 'success',
        roundId: 'round-2',
      },
      {
        id: '5',
        type: 'team_join',
        operator: '研发',
        operatorId: 'user-3',
        content: '加入团队 Alpha',
        timestamp: '2025-11-05T10:20:00Z',
        status: 'success',
      },
    ])

    setTasks([
      {
        id: '1',
        name: '小测验 1',
        description: '关于市场分析的测验',
        deadline: '2025-11-10T23:59:00Z',
        status: 'pending',
        type: 'quiz',
        url: '/quiz/1',
      },
      {
        id: '2',
        name: '成员互评',
        description: '对团队成员表现进行评价',
        deadline: '2025-11-15T23:59:00Z',
        status: 'pending',
        type: 'evaluation',
      },
      {
        id: '3',
        name: '财务分析报告',
        description: '提交上回合财务分析报告',
        deadline: '2025-11-05T23:59:00Z',
        status: 'overdue',
        type: 'report',
      },
    ])

    setMessages([
      {
        id: '1',
        forumType: 'team',
        title: '关于回合 3 生产计划的讨论',
        author: '见智',
        authorId: 'user-2',
        content: '我建议我们增加混合动力车的生产比重...',
        createdAt: '2025-11-07T10:15:00Z',
        isRead: false,
      },
      {
        id: '2',
        forumType: 'market',
        title: '市场前景分析分享',
        author: '见智',
        authorId: 'user-4',
        content: '根据最新的市场数据显示...',
        createdAt: '2025-11-06T15:30:00Z',
        isRead: true,
      },
      {
        id: '3',
        forumType: 'course',
        title: '回合截止时间调整通知',
        author: '教师',
        authorId: 'teacher-1',
        content: '由于系统维护，回合3截止时间延期到...',
        createdAt: '2025-11-05T09:00:00Z',
        isRead: true,
      },
    ])

    setNotifications([
      {
        id: '1',
        title: '回合截止提醒',
        content: '回合 3 将在 24 小时后截止，请及时提交决策',
        type: 'warning',
        isRead: false,
        createdAt: '2025-11-07T08:00:00Z',
      },
      {
        id: '2',
        title: '队友消息',
        content: '见智在小组论坛中@了您',
        type: 'info',
        isRead: false,
        createdAt: '2025-11-06T18:30:00Z',
      },
      {
        id: '3',
        title: '系统通知',
        content: '系统维护已完成，感谢您的耐心等待',
        type: 'success',
        isRead: true,
        createdAt: '2025-11-05T12:00:00Z',
      },
    ])
  }
  // 累计股东回报率数据
  const returnData = [
    { round: '回合1', team: 4500, market: 4200, return: 18.5 },
    { round: '回合2', team: 5200, market: 4800, return: 22.3 },
    { round: '回合3', team: 5800, market: 5100, return: 28.21 },
  ]

  const returnConfig = {
    data: returnData,
    xField: 'round',
    children: [
      {
        type: 'interval',
        yField: 'team',
      },
      {
        type: 'line',
        shapeField: 'smooth',
        yField: 'return',
        axis: { y: { position: 'right' } },
        style: { lineWidth: 2, stroke: '#fdae6b' },
      },
    ],
  }

  const getTaskStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'success'
      case 'overdue':
        return 'error'
      default:
        return 'warning'
    }
  }

  const getTaskStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return '已完成'
      case 'overdue':
        return '已逾期'
      default:
        return '进行中'
    }
  }

  const getMessageTypeText = (type: string) => {
    switch (type) {
      case 'team':
        return '小组论坛'
      case 'market':
        return '市场论坛'
      case 'course':
        return '课程论坛'
      default:
        return '论坛'
    }
  }

  const unreadNotifications = notifications.filter((n) => !n.isRead).length

  return (
    <div>
      <div style={{ marginBottom: '24px' }}>
        <Title level={2}>欢迎回来，{user?.name}！</Title>
        <Text type="secondary">
          这是您的个人仪表板，可以查看最新的活动和重要信息
        </Text>
      </div>

      <Row gutter={[24, 24]}>
        {/* 结果摘要卡片 */}
        <Col span={12}>
          <Card
            title="结果摘要"
            style={{ height: '450px' }}
            extra={
              <Button type="link" onClick={() => navigate('/results')}>
                查看详细结果
              </Button>
            }
          >
            <Row gutter={16} style={{ marginBottom: '24px' }}>
              <Col span={8}>
                <Statistic
                  title="市场份额"
                  value={metrics.marketShare}
                  suffix="%"
                  precision={1}
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="净利润"
                  value={metrics.netProfit}
                  suffix="千USD"
                />
              </Col>
              <Col span={8}>
                <Statistic
                  title="累计股息"
                  value={metrics.totalDividends}
                  suffix="千USD"
                />
              </Col>
            </Row>

            <div style={{ height: '400px' }}>
              <Title level={5}>累计股东回报率趋势</Title>
              <DualAxes {...returnConfig} height={250} />
            </div>
          </Card>
        </Col>

        {/* 活动卡片 */}
        <Col span={12}>
          <Card
            title="最近活动"
            style={{ height: '450px' }}
            extra={<Button type="link" onClick={() => navigate('/activities')}>查看更多</Button>}
          >
            <Timeline
              items={activities.slice(0, 5).map((activity) => ({
                children: (
                  <div>
                    <Text strong>{activity.content}</Text>
                    <br />
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      {activity.operator} -{' '}
                      {new Date(activity.timestamp).toLocaleString()}
                    </Text>
                  </div>
                ),
                color: activity.status === 'success' ? 'green' : 'red',
              }))}
            />
          </Card>
        </Col>

        {/* 任务卡片 */}
        <Col span={12}>
          <Card title="我的任务" style={{ height: '350px' }}>
            <List
              dataSource={tasks}
              renderItem={(task) => {
                const isOverdue =
                  new Date(task.deadline) < new Date() &&
                  task.status === 'pending'
                const timeLeft =
                  new Date(task.deadline).getTime() - new Date().getTime()
                const hoursLeft = Math.floor(timeLeft / (1000 * 60 * 60))

                return (
                  <List.Item>
                    <div style={{ width: '100%' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          marginBottom: '8px',
                        }}
                      >
                        <Text strong={isOverdue}>{task.name}</Text>
                        <Tag
                          color={getTaskStatusColor(
                            isOverdue ? 'overdue' : task.status
                          )}
                        >
                          {isOverdue
                            ? '已逾期'
                            : getTaskStatusText(task.status)}
                        </Tag>
                      </div>

                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        截止时间：{new Date(task.deadline).toLocaleString()}
                      </Text>

                      {!isOverdue &&
                        task.status === 'pending' &&
                        hoursLeft <= 24 &&
                        hoursLeft > 0 && (
                          <div style={{ marginTop: '4px' }}>
                            <Text type="danger" style={{ fontSize: '12px' }}>
                              剩余 {hoursLeft} 小时
                            </Text>
                          </div>
                        )}
                    </div>
                  </List.Item>
                )
              }}
            />
          </Card>
        </Col>

        {/* 讯息卡片 */}
        <Col span={12}>
          <Card
            title="论坛讯息"
            style={{ height: '350px' }}
            extra={<Button type="link" onClick={() => navigate('/forum/team')}>查看全部</Button>}
          >
            <List
              dataSource={messages.slice(0, 3)}
              renderItem={(message) => (
                <List.Item>
                  <div style={{ width: '100%' }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        marginBottom: '4px',
                      }}
                    >
                      {!message.isRead && (
                        <Badge
                          status="processing"
                          style={{ marginRight: '8px' }}
                        />
                      )}
                      <Text strong>{message.title}</Text>
                    </div>

                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      {message.author}（{getMessageTypeText(message.forumType)}
                      ）- {new Date(message.createdAt).toLocaleString()}
                    </Text>
                  </div>
                </List.Item>
              )}
            />
          </Card>
        </Col>
      </Row>

      {/* 快捷操作区 */}
      <Card title="快捷操作" style={{ marginTop: '24px' }}>
        <Row gutter={16}>
          <Col>
            <Button type="primary" size="large">
              提交决策
            </Button>
          </Col>
          <Col>
            <Button size="large" onClick={() => navigate('/results')}>
              查看结果
            </Button>
          </Col>
          <Col>
            <Badge count={unreadNotifications}>
              <Button size="large">通知中心</Button>
            </Badge>
          </Col>
          <Col>
            <Button
              type="dashed"
              size="large"
              onClick={() => navigate('/help')}
            >
              帮助中心
            </Button>
          </Col>
        </Row>
      </Card>
    </div>
  )
}

export default Dashboard

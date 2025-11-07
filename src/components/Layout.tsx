import React, { useEffect, useState } from 'react'
import { Outlet, useNavigate } from 'react-router-dom'
import {
  Layout as AntdLayout,
  Menu,
  Avatar,
  Dropdown,
  Button,
  Badge,
  Popover,
  List,
  Typography,
} from 'antd'
import { BellOutlined } from '@ant-design/icons'
import { useAuthStore } from '../stores/authStore'
import type { MenuProps } from 'antd'

const { Header, Sider, Content } = AntdLayout
const { Text } = Typography

interface Notification {
  id: string
  title: string
  content: string
  time: string
  read: boolean
}

const Layout: React.FC = () => {
  const navigate = useNavigate()
  const { user, logout } = useAuthStore()
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      title: '回合 3 截止时间调整',
      content: '回合 3 截止时间调整为 2025-11-10 23:59',
      time: '2025-11-07 10:30',
      read: false,
    },
    {
      id: '2',
      title: '新的论坛消息',
      content: '见智在小组论坛发布了新消息',
      time: '2025-11-07 09:15',
      read: false,
    },
    {
      id: '3',
      title: '决策提醒',
      content: '您的个人决策尚未保存，请及时保存',
      time: '2025-11-06 18:00',
      read: true,
    },
  ])
  const [notificationVisible, setNotificationVisible] = useState(false)

  useEffect(() => {
    // 如果用户未登录，重定向到登录页
    if (!user) {
      navigate('/login')
    }
  }, [user, navigate])

  const unreadCount = notifications.filter(n => !n.read).length

  const handleNotificationClick = (id: string) => {
    setNotifications(prev => 
      prev.map(n => n.id === id ? { ...n, read: true } : n)
    )
  }

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }

  const notificationContent = (
    <div style={{ width: 300 }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: 12,
        paddingBottom: 8,
        borderBottom: '1px solid #f0f0f0'
      }}>
        <Text strong>通知中心</Text>
        <Button type="link" size="small" onClick={markAllAsRead}>
          全部已读
        </Button>
      </div>
      <List
        size="small"
        dataSource={notifications}
        renderItem={(item) => (
          <List.Item
            style={{ 
              padding: '8px 0',
              opacity: item.read ? 0.6 : 1,
              cursor: 'pointer'
            }}
            onClick={() => handleNotificationClick(item.id)}
          >
            <div style={{ width: '100%' }}>
              <div style={{ fontWeight: item.read ? 'normal' : 'bold', marginBottom: 4 }}>
                {item.title}
              </div>
              <div style={{ fontSize: '12px', color: '#666', marginBottom: 4 }}>
                {item.content}
              </div>
              <div style={{ fontSize: '11px', color: '#999' }}>
                {item.time}
              </div>
            </div>
          </List.Item>
        )}
      />
      {notifications.length === 0 && (
        <div style={{ textAlign: 'center', color: '#999', padding: '20px 0' }}>
          暂无通知
        </div>
      )}
    </div>
  )

  const menuItems: MenuProps['items'] = [
    {
      key: 'dashboard',
      label: '首页',
      onClick: () => navigate('/dashboard'),
    },
    {
      key: 'decisions',
      label: '决策列表',
      onClick: () => navigate('/decisions'),
    },
    {
      key: 'decision',
      label: '决策',
      children: [
        {
          key: 'decision-demand',
          label: '需求决策',
          onClick: () => navigate('/decision/demand'),
        },
        {
          key: 'decision-production',
          label: '生产决策',
          onClick: () => navigate('/decision/production'),
        },
        {
          key: 'decision-hr',
          label: '人力资源决策',
          onClick: () => navigate('/decision/hr'),
        },
        {
          key: 'decision-rd',
          label: '研发决策',
          onClick: () => navigate('/decision/rd'),
        },
        {
          key: 'decision-marketing',
          label: '营销决策',
          onClick: () => navigate('/decision/marketing'),
        },
        {
          key: 'decision-logistics',
          label: '物流决策',
          onClick: () => navigate('/decision/logistics'),
        },
        {
          key: 'decision-tax',
          label: '税收决策',
          onClick: () => navigate('/decision/tax'),
        },
        {
          key: 'decision-finance',
          label: '财务决策',
          onClick: () => navigate('/decision/finance'),
        },
      ],
    },
    {
      key: 'results',
      label: '结果',
      onClick: () => navigate('/results'),
    },
    {
      key: 'activities',
      label: '活动历史',
      onClick: () => navigate('/activities'),
    },
    {
      key: 'forum',
      label: '论坛',
      children: [
        {
          key: 'forum-team',
          label: '小组论坛',
          onClick: () => navigate('/forum/team'),
        },
        {
          key: 'forum-market',
          label: '市场论坛',
          onClick: () => navigate('/forum/market'),
        },
        {
          key: 'forum-course',
          label: '课程论坛',
          onClick: () => navigate('/forum/course'),
        },
      ],
    },
  ]

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      label: '个人资料',
      onClick: () => navigate('/profile'),
    },
    {
      key: 'settings',
      label: '设置',
    },
    {
      type: 'divider',
    },
    {
      key: 'logout',
      label: '退出登录',
      onClick: () => {
        logout()
        navigate('/login')
      },
    },
  ]

  if (!user) {
    return null
  }

  return (
    <AntdLayout style={{ minHeight: '100vh' }}>
      <Header
        style={{
          padding: '0 24px',
          background: '#fff',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: '1px solid #f0f0f0',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <h1
            style={{
              margin: 0,
              marginRight: '24px',
              fontSize: '20px',
              fontWeight: 'bold',
            }}
          >
            经营模拟沙盘系统
          </h1>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Button
            type="text"
            title="帮助中心"
            onClick={() => navigate('/help')}
          >
            帮助
          </Button>

          <Popover
            content={notificationContent}
            title={null}
            trigger="click"
            open={notificationVisible}
            onOpenChange={setNotificationVisible}
            placement="bottomRight"
          >
            <Badge count={unreadCount}>
              <Button type="text" icon={<BellOutlined />} title="通知中心">
                通知
              </Button>
            </Badge>
          </Popover>

          <Dropdown menu={{ items: userMenuItems }} placement="bottomRight">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              <Avatar src={user.avatar} style={{ marginRight: '8px' }}>
                {user.name?.charAt(0)?.toUpperCase()}
              </Avatar>
              <span>{user.name}</span>
            </div>
          </Dropdown>
        </div>
      </Header>

      <AntdLayout>
        <Sider
          width={200}
          style={{
            background: '#fff',
            overflow: 'hidden',
            height: '100vh',
            position: 'sticky',
            insetInlineStart: 0,
            top: 60,
            scrollbarWidth: 'thin',
            scrollbarGutter: 'stable',
          }}
          breakpoint="lg"
          collapsedWidth="0"
        >
          <Menu
            mode="inline"
            style={{ height: '100%', borderRight: 0 }}
            items={menuItems}
            defaultSelectedKeys={['dashboard']}
          />
        </Sider>

        <Content
          style={{
            padding: '24px',
            background: '#f0f2f5',
            minHeight: 'calc(100vh - 64px)',
          }}
        >
          <Outlet />
        </Content>
      </AntdLayout>
    </AntdLayout>
  )
}

export default Layout

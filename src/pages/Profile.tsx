import React from 'react'
import {
  Card,
  Form,
  Input,
  Button,
  Select,
  Switch,
  Upload,
  Avatar,
  message,
  Divider,
  Typography,
  Row,
  Col,
} from 'antd'
import type { UploadProps } from 'antd'
import { useAuthStore } from '../stores/authStore'
import type { User } from '../types'

const { Title, Text } = Typography
const { Option } = Select

const Profile: React.FC = () => {
  const { user, updateProfile, isLoading } = useAuthStore()
  const [form] = Form.useForm()

  const handleSubmit = async (values: Partial<User>) => {
    try {
      await updateProfile(values)
      message.success('个人资料更新成功')
    } catch (error) {
      message.error(error instanceof Error ? error.message : '更新失败')
    }
  }

  const handleAvatarUpload: UploadProps['customRequest'] = (options) => {
    const { file } = options

    // 检查文件大小（最大5MB）
    if ((file as File).size > 5 * 1024 * 1024) {
      message.error('文件大小不能超过5MB')
      return
    }

    // 检查文件格式
    const isValidFormat = ['image/jpeg', 'image/png'].includes(
      (file as File).type
    )
    if (!isValidFormat) {
      message.error('只支持JPG和PNG格式的图片')
      return
    }

    // 这里应该上传到服务器，现在只是模拟
    setTimeout(() => {
      message.success('头像上传成功')
      // 这里应该更新用户头像URL
      // updateProfile({ avatar: 'new-avatar-url' });
    }, 1000)
  }

  if (!user) {
    return null
  }

  return (
    <div>
      <Title level={2}>个人资料</Title>

      <Row gutter={24}>
        <Col span={16}>
          <Card title="基本信息" style={{ marginBottom: '24px' }}>
            <Form
              form={form}
              initialValues={{
                name: user.name,
                email: user.email,
                language: user.language,
                timezone: user.timezone,
                autoEmailNotify: user.autoEmailNotify,
              }}
              onFinish={handleSubmit}
              layout="vertical"
            >
              <Form.Item
                label="姓名"
                name="name"
                rules={[
                  { required: true, message: '请输入姓名' },
                  { min: 2, message: '姓名至少2个字符' },
                  { max: 50, message: '姓名不能超过50个字符' },
                ]}
              >
                <Input placeholder="请输入姓名" />
              </Form.Item>

              <Form.Item
                label="邮箱地址"
                name="email"
                rules={[
                  { required: true, message: '请输入邮箱地址' },
                  { type: 'email', message: '请输入有效的邮箱地址' },
                ]}
              >
                <Input
                  placeholder="请输入邮箱地址"
                  suffix={
                    <Button type="link" size="small">
                      发送验证邮件
                    </Button>
                  }
                />
              </Form.Item>

              <Form.Item label="语言设置" name="language">
                <Select>
                  <Option value="zh">中文</Option>
                  <Option value="en">English</Option>
                </Select>
              </Form.Item>

              <Form.Item label="时区设置" name="timezone">
                <Select>
                  <Option value="GMT+8">GMT+8 (北京时间)</Option>
                  <Option value="GMT+0">GMT+0 (伦敦时间)</Option>
                  <Option value="GMT-5">GMT-5 (纽约时间)</Option>
                </Select>
              </Form.Item>

              <Form.Item
                label="自动邮件通知"
                name="autoEmailNotify"
                valuePropName="checked"
              >
                <Switch />
              </Form.Item>

              <Text type="secondary" style={{ fontSize: '12px' }}>
                开启后，您将收到论坛发帖、回合截止提醒、队友@等邮件通知
              </Text>

              <Divider />

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isLoading}
                  size="large"
                >
                  保存更改
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>

        <Col span={8}>
          <Card title="头像设置">
            <div style={{ textAlign: 'center' }}>
              <Avatar
                size={120}
                src={user.avatar}
                style={{ marginBottom: '16px' }}
              >
                {user.name?.charAt(0)?.toUpperCase()}
              </Avatar>

              <div>
                <Upload
                  showUploadList={false}
                  customRequest={handleAvatarUpload}
                  accept=".jpg,.jpeg,.png"
                >
                  <Button type="primary" ghost>
                    上传头像
                  </Button>
                </Upload>
              </div>

              <Text
                type="secondary"
                style={{ fontSize: '12px', display: 'block', marginTop: '8px' }}
              >
                支持JPG、PNG格式，文件大小不超过5MB
              </Text>
            </div>
          </Card>

          <Card title="账户信息" style={{ marginTop: '24px' }}>
            <div style={{ marginBottom: '16px' }}>
              <Text strong>用户角色：</Text>
              <Text style={{ marginLeft: '8px' }}>
                {user.role === 'student'
                  ? '学生'
                  : user.role === 'manager'
                  ? '团队管理员'
                  : '教师'}
              </Text>
            </div>

            {user.teamId && (
              <div style={{ marginBottom: '16px' }}>
                <Text strong>所属团队：</Text>
                <Text style={{ marginLeft: '8px' }}>{user.teamId}</Text>
              </div>
            )}

            {user.marketId && (
              <div>
                <Text strong>所在市场：</Text>
                <Text style={{ marginLeft: '8px' }}>{user.marketId}</Text>
              </div>
            )}
          </Card>
        </Col>
      </Row>
    </div>
  )
}

export default Profile

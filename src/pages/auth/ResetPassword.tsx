import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Form, 
  Input, 
  Button, 
  Card, 
  Typography, 
  message, 
  Steps,
  Result
} from 'antd';
import { useAuthStore } from '../../stores/authStore';

const { Title, Text } = Typography;
const { Step } = Steps;

const ResetPassword: React.FC = () => {
  const { resetPassword, verifyResetToken, isLoading } = useAuthStore();
  const [form] = Form.useForm();
  const [currentStep, setCurrentStep] = useState(0);
  const [email, setEmail] = useState('');

  const handleSendReset = async (values: { email: string }) => {
    try {
      await resetPassword(values.email);
      setEmail(values.email);
      setCurrentStep(1);
      message.success('重置邮件已发送，请检查您的邮箱');
    } catch (error) {
      message.error(error instanceof Error ? error.message : '发送失败');
    }
  };

  const handleVerifyReset = async (values: { 
    verificationCode: string; 
    newPassword: string;
    confirmPassword: string;
  }) => {
    try {
      await verifyResetToken(values.verificationCode, values.newPassword);
      setCurrentStep(2);
      message.success('密码重置成功');
    } catch (error) {
      message.error(error instanceof Error ? error.message : '重置失败');
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Title level={2} style={{ marginBottom: '8px' }}>
                重置密码
              </Title>
              <Text type="secondary">
                请输入您的注册邮箱，我们将发送重置链接
              </Text>
            </div>

            <Form
              form={form}
              name="resetPassword"
              onFinish={handleSendReset}
              autoComplete="off"
              size="large"
            >
              <Form.Item
                name="email"
                rules={[
                  { required: true, message: '请输入邮箱地址' },
                  { type: 'email', message: '请输入有效的邮箱地址' }
                ]}
              >
                <Input placeholder="注册邮箱地址" />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={isLoading}
                  block
                >
                  发送重置邮件
                </Button>
              </Form.Item>
            </Form>
          </>
        );

      case 1:
        return (
          <>
            <div style={{ textAlign: 'center', marginBottom: '32px' }}>
              <Title level={2} style={{ marginBottom: '8px' }}>
                验证重置码
              </Title>
              <Text type="secondary">
                我们已向 {email} 发送了6位验证码<br />
                验证码有效期15分钟
              </Text>
            </div>

            <Form
              form={form}
              name="verifyReset"
              onFinish={handleVerifyReset}
              autoComplete="off"
              size="large"
            >
              <Form.Item
                name="verificationCode"
                rules={[
                  { required: true, message: '请输入验证码' },
                  { len: 6, message: '验证码为6位数字' },
                  { pattern: /^\d{6}$/, message: '验证码必须为6位数字' }
                ]}
              >
                <Input 
                  placeholder="6位验证码" 
                  maxLength={6}
                  style={{ textAlign: 'center', fontSize: '18px', letterSpacing: '4px' }}
                />
              </Form.Item>

              <Form.Item
                name="newPassword"
                rules={[
                  { required: true, message: '请输入新密码' },
                  { min: 8, message: '密码至少8个字符' },
                  { max: 20, message: '密码不能超过20个字符' },
                  {
                    pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])/,
                    message: '密码必须包含大小写字母、数字和特殊字符'
                  }
                ]}
              >
                <Input.Password placeholder="新密码" />
              </Form.Item>

              <Form.Item
                name="confirmPassword"
                dependencies={['newPassword']}
                rules={[
                  { required: true, message: '请确认新密码' },
                  ({ getFieldValue }) => ({
                    validator(_, value) {
                      if (!value || getFieldValue('newPassword') === value) {
                        return Promise.resolve();
                      }
                      return Promise.reject(new Error('两次输入的密码不一致'));
                    }
                  })
                ]}
              >
                <Input.Password placeholder="确认新密码" />
              </Form.Item>

              <Form.Item>
                <Button 
                  type="primary" 
                  htmlType="submit" 
                  loading={isLoading}
                  block
                >
                  重置密码
                </Button>
              </Form.Item>
            </Form>

            <div style={{ textAlign: 'center', marginTop: '16px' }}>
              <Button 
                type="link" 
                onClick={() => handleSendReset({ email })}
                disabled={isLoading}
              >
                没收到邮件？重新发送
              </Button>
            </div>
          </>
        );

      case 2:
        return (
          <Result
            status="success"
            title="密码重置成功"
            subTitle="您的密码已成功重置，现在可以使用新密码登录了"
            extra={
              <Link to="/login">
                <Button type="primary" size="large">
                  立即登录
                </Button>
              </Link>
            }
          />
        );

      default:
        return null;
    }
  };

  return (
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      padding: '20px'
    }}>
      <Card 
        style={{ 
          width: '100%', 
          maxWidth: '500px',
          borderRadius: '8px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
        }}
      >
        {currentStep < 2 && (
          <Steps 
            current={currentStep} 
            style={{ marginBottom: '32px' }}
            size="small"
          >
            <Step title="输入邮箱" />
            <Step title="验证重置" />
            <Step title="完成" />
          </Steps>
        )}

        {renderStepContent()}

        {currentStep === 0 && (
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Text type="secondary">
              想起密码了？ <Link to="/login">立即登录</Link>
            </Text>
          </div>
        )}
      </Card>
    </div>
  );
};

export default ResetPassword;
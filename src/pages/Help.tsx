// 页面功能：
// #### 3.1.2 帮助中心
// 1.	功能描述：解决用户系统操作问题，区分 “功能问题” 与 “内容问题”
// 2.	功能点：
//     1.	问题分类：菜单 Tab 分 “平台功能”（如决策提交、结果查看）、“业务规则”（如生产成本计算）、“常见问题”（如登录失败）
//     2.	问题提交：
//         1.	功能问题：点击 “联系 Cesim 支持”，跳转表单（字段：问题描述、截图上传、联系方式），提交后生成工单编号，支持通过编号查询进度
//         2.	内容问题：点击 “联系导师”，显示导师邮箱 / 联系方式（取自教师配置），支持一键发送邮件
//     3.	帮助文档：提供系统操作视频教程（嵌入 MP4）、PDF 版《决策指南》下载（与 “阅读材料” 模块同步）

import React from 'react'
import { Typography, Tabs, Button, Upload, message } from 'antd'
import { UploadOutlined } from '@ant-design/icons'
const { Title, Paragraph } = Typography

const Help: React.FC = () => {
  return (
    <div style={{ margin: '0 auto' }}>
      <Title level={2}>帮助中心</Title>
      <Tabs defaultActiveKey="1">
        <Tabs.TabPane tab="平台功能" key="1">
          <Paragraph>这里是关于平台功能的帮助内容。</Paragraph>
          <Paragraph>
            如果您有任何问题，请点击下方按钮联系 Cesim 支持团队。
          </Paragraph>
          <Button type="primary" href="mailto:support@cesim.com">
            联系 Cesim 支持
          </Button>
        </Tabs.TabPane>
        <Tabs.TabPane tab="业务规则" key="2">
          <Paragraph>这里是关于业务规则的帮助内容。</Paragraph>
          <Paragraph>如果您有任何内容问题，请联系您的导师。</Paragraph>
          <Button type="primary" href="mailto:mentor@cesim.com">
            联系导师
          </Button>
        </Tabs.TabPane>
        <Tabs.TabPane tab="常见问题" key="3">
          <Paragraph>这里是常见问题的帮助内容。</Paragraph>
          <Paragraph>您可以上传截图以帮助我们更好地理解您的问题。</Paragraph>
          <Upload
            name="screenshot"
            action="/upload.do"
            onChange={({ file, fileList }) => {
              if (file.status === 'done') {
                message.success(`${file.name} 上传成功`)
              } else if (file.status === 'error') {
                message.error(`${file.name} 上传失败`)
              }
              console.log(fileList)
            }}
          >
            <Button icon={<UploadOutlined />}>上传截图</Button>
          </Upload>
        </Tabs.TabPane>
      </Tabs>
    </div>
  )
}

export default Help

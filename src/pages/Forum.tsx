import React, { useState, useEffect, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { 
  Card, 
  Button, 
  Typography, 
  List,
  Avatar,
  Input,
  Modal,
  Form,
  message,
  Divider,
  Tag,
  Space
} from 'antd';
import { PlusOutlined, MessageOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

interface Post {
  id: string;
  title: string;
  content: string;
  author: string;
  authorAvatar?: string;
  time: string;
  replies: Reply[];
  tags?: string[];
}

interface Reply {
  id: string;
  content: string;
  author: string;
  authorAvatar?: string;
  time: string;
}

const Forum: React.FC = () => {
  const { type } = useParams<{ type: string }>();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [newPostModalVisible, setNewPostModalVisible] = useState(false);
  const [replyModalVisible, setReplyModalVisible] = useState(false);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [form] = Form.useForm();
  const [replyForm] = Form.useForm();

  const forumTypeMap = {
    'team': '小组论坛',
    'market': '市场论坛', 
    'course': '课程论坛'
  };

  const forumTitle = forumTypeMap[type as keyof typeof forumTypeMap] || '论坛';

  // Mock数据生成函数
  const generateMockPosts = useCallback((): Post[] => {
    const titles = [
      '关于回合 3 生产计划的讨论',
      '市场分析和竞争策略',
      '财务决策优化建议',
      '团队协作经验分享',
      '技术研发投入分析',
      '营销策略调整方案'
    ];
    const authors = ['张三', '李四', '王五', '浓墨', '见智'];
    const contents = [
      '我们需要重新评估当前的生产计划，考虑到市场需求的变化...',
      '根据最新的市场数据，我建议调整我们的定价策略...',
      '在财务方面，我觉得我们应该更保守一些，降低风险...',
      '分享一些我在团队协作中的经验和心得...',
      '关于研发投入，我们需要平衡短期收益和长期发展...',
      '营销策略需要根据不同区域的特点进行调整...'
    ];

    return Array.from({ length: 8 }, (_, i) => ({
      id: `post_${i + 1}`,
      title: titles[Math.floor(Math.random() * titles.length)],
      content: contents[Math.floor(Math.random() * contents.length)],
      author: authors[Math.floor(Math.random() * authors.length)],
      authorAvatar: undefined,
      time: dayjs().subtract(Math.floor(Math.random() * 7), 'day').format('YYYY-MM-DD HH:mm'),
      replies: Array.from({ length: Math.floor(Math.random() * 5) }, (_, j) => ({
        id: `reply_${i}_${j}`,
        content: `这是回复内容 ${j + 1}...`,
        author: authors[Math.floor(Math.random() * authors.length)],
        time: dayjs().subtract(Math.floor(Math.random() * 3), 'day').format('YYYY-MM-DD HH:mm')
      })),
      tags: Math.random() > 0.5 ? ['讨论', '重要'] : []
    }));
  }, []);

  // 加载帖子数据
  const loadPosts = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      const newPosts = generateMockPosts();
      setPosts(newPosts);
      setLoading(false);
    }, 500);
  }, [generateMockPosts]);

  useEffect(() => {
    loadPosts();
  }, [loadPosts, type]);

  // 发布新帖
  const handleNewPost = async () => {
    try {
      const values = await form.validateFields();
      const newPost: Post = {
        id: `post_${Date.now()}`,
        title: values.title,
        content: values.content,
        author: '当前用户',
        time: dayjs().format('YYYY-MM-DD HH:mm'),
        replies: [],
        tags: ['新帖']
      };
      setPosts(prev => [newPost, ...prev]);
      setNewPostModalVisible(false);
      form.resetFields();
      message.success('发帖成功！');
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  // 回复帖子
  const handleReply = async () => {
    if (!selectedPost) return;
    
    try {
      const values = await replyForm.validateFields();
      const newReply: Reply = {
        id: `reply_${Date.now()}`,
        content: values.content,
        author: '当前用户',
        time: dayjs().format('YYYY-MM-DD HH:mm')
      };
      
      setPosts(prev => 
        prev.map(post => 
          post.id === selectedPost.id 
            ? { ...post, replies: [...post.replies, newReply] }
            : post
        )
      );
      setReplyModalVisible(false);
      setSelectedPost(null);
      replyForm.resetFields();
      message.success('回复成功！');
    } catch (error) {
      console.error('Validation failed:', error);
    }
  };

  const showReplyModal = (post: Post) => {
    setSelectedPost(post);
    setReplyModalVisible(true);
  };

  return (
    <div style={{ padding: '24px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
        <Title level={2}>{forumTitle}</Title>
        <Button 
          type="primary" 
          icon={<PlusOutlined />}
          onClick={() => setNewPostModalVisible(true)}
        >
          发新帖
        </Button>
      </div>

      <Card>
        <List
          loading={loading}
          itemLayout="vertical"
          size="large"
          dataSource={posts}
          renderItem={(item) => (
            <List.Item
              key={item.id}
              actions={[
                <Button 
                  type="text" 
                  icon={<MessageOutlined />}
                  onClick={() => showReplyModal(item)}
                >
                  回复 ({item.replies.length})
                </Button>
              ]}
            >
              <List.Item.Meta
                avatar={
                  <Avatar size={40}>
                    {item.author.charAt(0)}
                  </Avatar>
                }
                title={
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span>{item.title}</span>
                    {item.tags && item.tags.map(tag => (
                      <Tag key={tag}>{tag}</Tag>
                    ))}
                  </div>
                }
                description={
                  <Space>
                    <Text type="secondary">{item.author}</Text>
                    <Text type="secondary">•</Text>
                    <Text type="secondary">{item.time}</Text>
                  </Space>
                }
              />
              <Paragraph ellipsis={{ rows: 2, expandable: true }}>
                {item.content}
              </Paragraph>
              
              {item.replies.length > 0 && (
                <>
                  <Divider style={{ margin: '16px 0 8px 0' }} />
                  <div style={{ marginLeft: '48px' }}>
                    <Text type="secondary" style={{ fontSize: '12px' }}>最新回复：</Text>
                    {item.replies.slice(0, 2).map(reply => (
                      <div key={reply.id} style={{ marginTop: '8px', padding: '8px', backgroundColor: '#f8f9fa', borderRadius: '4px' }}>
                        <Space>
                          <Text strong style={{ fontSize: '12px' }}>{reply.author}:</Text>
                          <Text style={{ fontSize: '12px' }}>{reply.content}</Text>
                          <Text type="secondary" style={{ fontSize: '11px' }}>({reply.time})</Text>
                        </Space>
                      </div>
                    ))}
                    {item.replies.length > 2 && (
                      <Text type="secondary" style={{ fontSize: '12px' }}>
                        还有 {item.replies.length - 2} 条回复...
                      </Text>
                    )}
                  </div>
                </>
              )}
            </List.Item>
          )}
        />
      </Card>

      {/* 发帖模态框 */}
      <Modal
        title="发布新帖"
        open={newPostModalVisible}
        onOk={handleNewPost}
        onCancel={() => {
          setNewPostModalVisible(false);
          form.resetFields();
        }}
        width={600}
      >
        <Form form={form} layout="vertical">
          <Form.Item
            name="title"
            label="帖子标题"
            rules={[
              { required: true, message: '请输入帖子标题' },
              { max: 50, message: '标题最多50个字符' }
            ]}
          >
            <Input placeholder="请输入帖子标题" />
          </Form.Item>
          <Form.Item
            name="content"
            label="帖子内容"
            rules={[
              { required: true, message: '请输入帖子内容' },
              { min: 10, message: '内容至少10个字符' }
            ]}
          >
            <TextArea 
              rows={6} 
              placeholder="请输入帖子内容"
              showCount
              maxLength={1000}
            />
          </Form.Item>
        </Form>
      </Modal>

      {/* 回复模态框 */}
      <Modal
        title={`回复：${selectedPost?.title}`}
        open={replyModalVisible}
        onOk={handleReply}
        onCancel={() => {
          setReplyModalVisible(false);
          setSelectedPost(null);
          replyForm.resetFields();
        }}
        width={500}
      >
        <Form form={replyForm} layout="vertical">
          <Form.Item
            name="content"
            label="回复内容"
            rules={[
              { required: true, message: '请输入回复内容' },
              { min: 5, message: '回复内容至少5个字符' }
            ]}
          >
            <TextArea 
              rows={4} 
              placeholder="请输入回复内容"
              showCount
              maxLength={500}
            />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

export default Forum;
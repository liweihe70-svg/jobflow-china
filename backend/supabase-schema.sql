-- ============================================================
-- JobFlow China — Supabase 数据库建表 + 种子数据
-- 在 Supabase SQL Editor 中执行此文件
-- ============================================================

-- 启用 UUID 扩展（Supabase 默认已启用）
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ============================================================
-- 1. 职位表
-- ============================================================
CREATE TABLE IF NOT EXISTS jobs (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    company TEXT NOT NULL,
    logo TEXT NOT NULL DEFAULT '',
    logo_color TEXT NOT NULL DEFAULT 'from-blue-500 to-indigo-600',
    salary TEXT NOT NULL DEFAULT '',
    location TEXT NOT NULL DEFAULT '',
    tags TEXT[] DEFAULT '{}',
    description TEXT,
    requirements TEXT[] DEFAULT '{}',
    company_size TEXT,
    industry TEXT,
    benefits TEXT[] DEFAULT '{}',
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 2. 用户信息表
-- ============================================================
CREATE TABLE IF NOT EXISTS profiles (
    id TEXT PRIMARY KEY DEFAULT 'default-user',
    name TEXT NOT NULL,
    avatar_url TEXT,
    title TEXT,
    experience_years INT DEFAULT 0,
    status_text TEXT,
    stats_applied INT DEFAULT 0,
    stats_interview INT DEFAULT 0,
    stats_saved INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 3. 投递记录表
-- ============================================================
CREATE TABLE IF NOT EXISTS applications (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'default-user',
    job_id UUID NOT NULL REFERENCES jobs(id) ON DELETE CASCADE,
    status TEXT NOT NULL DEFAULT '已投递',
    status_type TEXT NOT NULL DEFAULT 'sent',
    applied_at TIMESTAMPTZ DEFAULT NOW(),
    UNIQUE(user_id, job_id)
);

-- ============================================================
-- 4. 消息表
-- ============================================================
CREATE TABLE IF NOT EXISTS messages (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL DEFAULT 'default-user',
    sender_name TEXT NOT NULL,
    sender_avatar TEXT,
    sender_initials TEXT,
    sender_color TEXT,
    company TEXT NOT NULL,
    role TEXT NOT NULL,
    preview TEXT NOT NULL,
    time_display TEXT NOT NULL,
    unread BOOLEAN DEFAULT FALSE,
    online BOOLEAN DEFAULT FALSE,
    sent_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 5. 简历表
-- ============================================================
CREATE TABLE IF NOT EXISTS resumes (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id TEXT NOT NULL UNIQUE DEFAULT 'default-user',
    name TEXT NOT NULL,
    age INT,
    city TEXT,
    phone TEXT,
    email TEXT,
    expected_position TEXT,
    expected_city TEXT,
    expected_salary TEXT,
    job_status TEXT,
    completion INT DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ============================================================
-- 6. 工作经历表
-- ============================================================
CREATE TABLE IF NOT EXISTS work_experiences (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    position TEXT NOT NULL,
    company TEXT NOT NULL,
    start_date TEXT NOT NULL,
    end_date TEXT NOT NULL,
    descriptions TEXT[] DEFAULT '{}'
);

-- ============================================================
-- 7. 教育经历表
-- ============================================================
CREATE TABLE IF NOT EXISTS educations (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    school TEXT NOT NULL,
    major TEXT NOT NULL,
    degree TEXT NOT NULL,
    start_year TEXT NOT NULL,
    end_year TEXT NOT NULL
);

-- ============================================================
-- 8. 技能标签表
-- ============================================================
CREATE TABLE IF NOT EXISTS skills (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    resume_id UUID NOT NULL REFERENCES resumes(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    is_primary BOOLEAN DEFAULT FALSE
);


-- ============================================================
-- 种子数据（可重复执行，先清空再插入）
-- NOTE: 按外键依赖顺序清空，避免约束冲突
-- ============================================================
TRUNCATE skills, educations, work_experiences, resumes,
         messages, applications, profiles, jobs
CASCADE;

-- 职位数据
INSERT INTO jobs (title, company, logo, logo_color, salary, location, tags, description, requirements, company_size, industry, benefits) VALUES
(
    '资深用户体验设计师',
    'TechFlow Inc.',
    'TF',
    'from-blue-500 to-indigo-600',
    '30k - 50k',
    '北京',
    ARRAY['UX设计', 'Figma', '用户研究', '3-5年'],
    '负责公司核心产品的用户体验设计，主导用户研究、交互设计和设计系统的建设。你将与产品、开发团队紧密合作，从用户需求出发创造优雅且高效的产品体验。',
    ARRAY['5年以上 UX 设计经验', '精通 Figma、Sketch 等设计工具', '有Design System 建设经验', '出色的沟通与协作能力', '本科及以上学历，设计相关专业优先'],
    '500-1000人',
    '互联网/科技',
    ARRAY['六险一金', '弹性工作', '免费三餐', '年度旅游', '股票期权']
),
(
    '前端开发工程师',
    'PixelPerfect',
    'PP',
    'from-purple-500 to-pink-500',
    '25k - 40k',
    '上海',
    ARRAY['React', 'TypeScript', 'Vue', '2-3年'],
    '参与前端项目的设计与开发，负责复杂交互组件和页面的实现。需要具备良好的代码编写习惯和性能优化意识。',
    ARRAY['3年以上前端开发经验', '精通 React 或 Vue 框架', '熟悉 TypeScript', '了解前端工程化和性能优化', '有移动端 H5 开发经验优先'],
    '100-500人',
    '软件开发',
    ARRAY['五险一金', '弹性上下班', '技术分享', '零食饮料']
),
(
    '产品经理',
    'CloudSystems',
    'CS',
    'from-emerald-400 to-teal-600',
    '35k - 60k',
    '深圳',
    ARRAY['B端产品', '数据分析', 'SaaS', '5年+'],
    '负责公司 SaaS 产品线的规划和推进，从用户需求调研到功能落地的全流程管理。',
    ARRAY['5年以上产品经理经验', '有 B 端 SaaS 产品经验', '数据分析能力强', '具备良好的逻辑思维和表达能力', '本科及以上学历'],
    '1000-5000人',
    'SaaS/云服务',
    ARRAY['六险一金', '年终奖', '带薪年假15天', '住房补贴']
),
(
    '视觉设计师',
    'CreativeMind',
    'CM',
    'from-orange-400 to-red-500',
    '20k - 30k',
    '杭州',
    ARRAY['品牌设计', 'UI设计', 'C4D', '1-3年'],
    '负责公司品牌视觉体系的建设和维护，包括产品 UI、运营活动、品牌物料的设计。',
    ARRAY['2年以上视觉设计经验', '精通 PS、AI 等设计软件', '有品牌设计经验优先', '审美在线，追求细节'],
    '50-100人',
    '设计咨询',
    ARRAY['五险一金', '弹性工作', '设计书籍报销']
),
(
    '后端开发工程师',
    'DataMatrix',
    'DM',
    'from-cyan-500 to-blue-600',
    '28k - 45k',
    '北京',
    ARRAY['Python', 'Go', '微服务', '3-5年'],
    '负责高并发后端系统的架构设计与开发，参与技术选型和核心模块开发。',
    ARRAY['3年以上后端开发经验', '精通 Python 或 Go', '熟悉微服务架构', '有高并发系统开发经验', '熟悉 MySQL、Redis、Kafka 等'],
    '200-500人',
    '大数据/AI',
    ARRAY['六险一金', '期权激励', '年终奖4个月', '免费午餐']
),
(
    '数据分析师',
    'InsightHub',
    'IH',
    'from-amber-400 to-orange-500',
    '18k - 28k',
    '广州',
    ARRAY['SQL', 'Python', 'BI', '1-3年'],
    '负责业务数据的采集、清洗和分析，为产品决策提供数据支持。',
    ARRAY['2年以上数据分析经验', '精通 SQL', '熟悉 Python 数据处理', '有 BI 工具使用经验', '对数据敏感，善于发现问题'],
    '100-200人',
    '数据服务',
    ARRAY['五险一金', '弹性工作', '培训补贴', '团建活动']
),
(
    '运营总监',
    'GrowthEngine',
    'GE',
    'from-rose-400 to-pink-600',
    '40k - 60k',
    '上海',
    ARRAY['用户增长', '活动运营', '团队管理', '5年+'],
    '负责公司整体运营战略的制定和执行，管理运营团队，推动用户增长和活跃度提升。',
    ARRAY['5年以上互联网运营经验', '有团队管理经验', '擅长用户增长策略', '数据驱动思维', '有成功案例优先'],
    '500-1000人',
    '社交/内容',
    ARRAY['六险一金', '股票期权', '带薪年假20天', '高端体检']
),
(
    '全栈开发工程师',
    'StartupX',
    'SX',
    'from-violet-500 to-purple-600',
    '30k - 50k',
    '成都',
    ARRAY['React', 'Node.js', 'AWS', '3-5年'],
    '作为创业团队核心成员，负责产品全栈开发，参与技术架构决策。',
    ARRAY['3年以上全栈开发经验', '精通 React + Node.js', '有 AWS/GCP 部署经验', '自驱力强', '能适应创业节奏'],
    '10-50人',
    '创业公司',
    ARRAY['期权激励', '弹性工作', '远程办公', '无限带薪假']
);

-- 用户信息
INSERT INTO profiles (id, name, avatar_url, title, experience_years, status_text, stats_applied, stats_interview, stats_saved) VALUES
(
    'default-user',
    'Alex Chen',
    'https://lh3.googleusercontent.com/aida-public/AB6AXuAtkI3nMQwMGUQeSIQ6EhWhXP0AnUOd7uYi5bJXTO_xNPq2P-oRqt-XTFkXeFI_258gTeHX1c6Cp2gPSnisScLx83TLDjSXFyuCQ1GQuTfA1qzRrGKs-2nLK_UGtms5FxTDBitqvmD8s2PxsGLSkD_6Sa5froLgfSceVgQGt0OPrM9BZShZVgNFSB9bmrkT1DurJGSUDf9QPtYBYctbh01Q_jFVUTDPLQ_37p60l1V6Y_WpRwXKyK7mTS5QF6LFmWW0oS_RpCeH3XnC',
    '产品设计师 | 5年经验',
    5,
    '正在寻找机会',
    12,
    3,
    8
);

-- 投递记录（关联已有职位）
INSERT INTO applications (user_id, job_id, status, status_type, applied_at)
SELECT 'default-user', id, '面试邀请', 'interview', NOW() - INTERVAL '3 days'
FROM jobs WHERE company = 'TechFlow Inc.' LIMIT 1;

INSERT INTO applications (user_id, job_id, status, status_type, applied_at)
SELECT 'default-user', id, '简历被查看', 'viewed', NOW() - INTERVAL '5 days'
FROM jobs WHERE company = 'PixelPerfect' LIMIT 1;

INSERT INTO applications (user_id, job_id, status, status_type, applied_at)
SELECT 'default-user', id, '已投递', 'sent', NOW() - INTERVAL '1 day'
FROM jobs WHERE company = 'CloudSystems' LIMIT 1;

INSERT INTO applications (user_id, job_id, status, status_type, applied_at)
SELECT 'default-user', id, '流程结束', 'rejected', NOW() - INTERVAL '10 days'
FROM jobs WHERE company = 'CreativeMind' LIMIT 1;

-- 消息数据
INSERT INTO messages (user_id, sender_name, sender_avatar, company, role, preview, time_display, unread, online, sent_at) VALUES
('default-user', '莎拉·詹金斯', 'https://lh3.googleusercontent.com/aida-public/AB6AXuDwO_vi8n3123_ESy-YYG3FPv0XNM1L5dHCBjmSdR_-C4ynvLzDo6mqEGK-RddpkcqQu8ZxtdtaFDA3QshXh7Q71H6qGn0SnySvY6PhX8nVJgBlBVFPd1EKxDu3Tw9dXBjAoI6fa5aJavboBuOh4BlwgXLHH6Et013xMA1ULUF1NcGYCY6QDAyneoLPi40n0otyNWr1BF-UYn4A06Kji3jOaJsTnkxvnCMLVrZx8j52UevnR6UvZsOWRQw4CxWjfmKhRnccnCfBim1S', 'TechFlow Inc.', 'UX 设计师职位', '你好！你什么时候方便就你的作品集简短通话？', '上午 10:30', true, true, NOW() - INTERVAL '2 hours'),
('default-user', '大卫·陈', 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK5mH1qxfw4pIblR3Mdlz5eBngcITqXXoVKgBTQL10aeriKslDSRO-ykf2k1Ne4TXsd9ZHaQerQo87L_40kUaYUB7uQvN8_TSeVEQxBheYhUxV5iIwIenmKYv6PgE15TaZ2FYUFBjW-MpwoUizf8qJrlA6GbCgQllKtFBqkUuoNK093ftjv5Rg9BD_HEeQSFTCjdquRYzhKkATSIEkt1fTaniopoMZdBdkwzjrKLLbZnf7dhn9yZKWeekeKhpz4k3x_93eUJPUEBY9', 'PixelPerfect Studios', '前端开发', '太好了，期待明天见到你。', '上午 9:15', true, false, NOW() - INTERVAL '3 hours'),
('default-user', '艾米莉·张', 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmz1b_wkpbh2OgKs7UBdtjg_gd_PHxpsvM9muP4R3dT39AsjoDRfIZsWazI_F2AnfIWfyvGmaMWSnz3cTzHym0CX1pNyh3fmrrCWjgBNnxL_By_84VbISATz7X3sdyjCN4xgh8vNfK7CWe1WWhPYWeUmry7R4tJ2fjee2N0f5KCdf9VyntxJ6dGTrk0mj2Pr-XPftarB7MznfEVWobIJlBtYZvSOaDn7tsqQk8Ob4ZmuUEZSeNSO73qfQc3xS3ALaNBEh-lfHytulJ', '环球金融', '产品经理', '谢谢你的申请。我们会尽快联系你。', '昨天', false, true, NOW() - INTERVAL '1 day'),
('default-user', '迈克尔·金', NULL, '金士顿科技', '软件工程师 II', '让我跟招聘经理确认一下。', '周二', false, false, NOW() - INTERVAL '3 days'),
('default-user', '亚历克斯·里维拉', 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0Ujey5obVowvYaYIP46CG_tbAt0p8Kpe2FPDX9Oymuz1eMUiGeNUmdsxIWQdS47Fjc1A-lx2oD_xEsXNXa4KN6aE7EU98s7f3ncQAzu_FleAT1nxwqOxYHyUHY0uyuAB1R6141XP291R_-2yh0gCOu8_qbNQXqQAOn1g7_qj0MOiT1lvIXwotQlw1YfZ_tUBHBMSiJyLx8z2cBy9frQwOvRoMozwy_QkX4n1Ua9bT0vbUZ5JNqlpC0pn9x043wfuDI8rkI9eJ89tg', '创业公司', '市场主管', '理想情况下，我们需要有 3 年经验的人。', '周一', false, false, NOW() - INTERVAL '4 days'),
('default-user', '杰西卡·李', 'https://lh3.googleusercontent.com/aida-public/AB6AXuBn-Ik0eV4Hz_M0duHz-ueLpIBwN4EU7HMmclTgQq7us3wRsilHrUqzevS6zENS4IRyGk8H7xQK4hFURKwZLsyYkfdUNmTk_sMgSGUYc_z4MUpOrzvO3-WvSe_MzPHtFhybnHYGbiT-_4wkb3HvDgwMek2aeCylq18odP6m8VHMp3nuJ_c3B2RTAyJSNYP5t51i9PCa5CwSGtAIsl0PUnf2pm6nExCbrCmY8CGjT_jovGiO-s-PL06hifQuqcPxHpkfnxdeVJQbTUvw', '创意解决方案', '艺术总监', '你能发一下你最新的 PDF 吗？', '上周', false, false, NOW() - INTERVAL '7 days');

-- 更新迈克尔·金的消息（无头像，用 initials）
UPDATE messages SET sender_initials = 'MK', sender_color = 'from-indigo-500 to-purple-600' WHERE sender_name = '迈克尔·金';

-- 简历数据
INSERT INTO resumes (user_id, name, age, city, phone, email, expected_position, expected_city, expected_salary, job_status, completion) VALUES
('default-user', '张伟', 27, '北京', '138-xxxx-xxxx', 'zhang@email.com', '高级产品经理', '北京', '25k-35k / 月', '随时入职', 85);

-- 工作经历
INSERT INTO work_experiences (resume_id, position, company, start_date, end_date, descriptions)
SELECT id, '高级产品经理', '字节跳动 (ByteDance)', '2021.03', '至今',
    ARRAY['负责今日头条内容分发策略优化，提升用户留存率5%。', '主导新功能模块从0到1的落地，协调研发与设计团队。', '建立数据监控体系，通过A/B测试驱动产品迭代。']
FROM resumes WHERE user_id = 'default-user' LIMIT 1;

INSERT INTO work_experiences (resume_id, position, company, start_date, end_date, descriptions)
SELECT id, '产品经理', '滴滴出行 (DiDi)', '2019.06', '2021.02',
    ARRAY['负责快车业务司乘体验优化，成功降低客诉率12%，主导司机端派单逻辑重构项目。']
FROM resumes WHERE user_id = 'default-user' LIMIT 1;

-- 教育经历
INSERT INTO educations (resume_id, school, major, degree, start_year, end_year)
SELECT id, '北京大学', '计算机科学与技术', '硕士', '2017', '2019'
FROM resumes WHERE user_id = 'default-user' LIMIT 1;

-- 技能标签
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, '产品策略', true FROM resumes WHERE user_id = 'default-user' LIMIT 1;
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, '数据分析', true FROM resumes WHERE user_id = 'default-user' LIMIT 1;
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, 'Figma', false FROM resumes WHERE user_id = 'default-user' LIMIT 1;
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, 'Axure', false FROM resumes WHERE user_id = 'default-user' LIMIT 1;
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, 'SQL', false FROM resumes WHERE user_id = 'default-user' LIMIT 1;
INSERT INTO skills (resume_id, name, is_primary)
SELECT id, 'Agile/Scrum', false FROM resumes WHERE user_id = 'default-user' LIMIT 1;

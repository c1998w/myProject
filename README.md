# 山西农业大学图书馆流通系统

纯前端静态网站，实现图书馆首页、登录/注册、读者服务与读者互动等 5 个页面及规定跳转。

## 🛠️ 技术栈

- **Frontend**: HTML5 + CSS3 + 原生 JavaScript
- **项目类型**: 纯前端静态网站，无后端、无数据库

## 🚀 快速启动

1. 克隆或下载项目到本地
2. 直接用浏览器打开 `index.html`，或使用本地静态服务器

```bash
# 使用 Python 启动简易 HTTP 服务（任选其一）
python -m http.server 8080
# 或
python3 -m http.server 8080

# 访问 http://localhost:8080
```

## 🧪 使用说明

- **登录**：需先注册，再使用注册时的用户名和密码登录
- **注册**：填写用户名、密码及确认密码，校验通过后跳转至登录页
- **已登录**：右上角显示用户名，可点击下拉菜单「退出登录」

## 🗃️ 功能介绍

### 核心功能

1. **首页（index.html）**
   - 图书馆简介 Hero 区
   - 读者服务、读者互动入口卡片
   - 右上角登录/注册入口

2. **登录（login.html）**
   - 用户名、密码表单
   - 仅已注册用户可登录
   - 登录成功后跳转首页

3. **注册（register.html）**
   - 用户名、密码、确认密码表单
   - 注册成功后跳转登录页

4. **读者服务 · 借阅服务（borrow.html）**
   - 借阅规则、流程与注意事项

5. **读者互动 · 联系我们（about.html）**
   - 馆址、开放时间与联系方式

6. **Toast 提示**
   - 参考 Ant Design Message 的 toast 效果
   - 表单校验失败、登录失败等提示使用顶部居中的 Toast 显示

### 技术特点

- **零依赖**：纯 HTML/CSS/JS，无需 Node、构建工具
- **本地存储**：注册用户数据存于 `localStorage`，登录状态存于 `sessionStorage`
- **响应式**：适配桌面与移动端，无明显横向滚动
- **统一导航**：5 个页面共用头部导航与样式

## 📁 项目结构

```
20.SXAULibraryCirculationSystem-2626/
├── README.md               # 项目说明文档
├── index.html              # 图书馆首页
├── login.html              # 登录页
├── register.html           # 注册页
├── borrow.html             # 读者服务 - 借阅服务
├── about.html              # 读者互动 - 联系我们
├── css/
│   └── style.css           # 公共样式
├── js/
│   ├── toast.js            # Toast 提示组件（参考 Ant Design Message）
│   └── main.js             # 公共脚本（导航、表单、登录注册逻辑）
├── images/                 # 图片资源
│   ├── hero-bg.jpg
│   ├── card-borrow.jpg
│   ├── card-about.jpg
│   ├── borrow-banner.jpg
│   └── about-banner.jpg
└── doc/                    # 项目文档
    ├── 需求说明与技术栈.md
    ├── 需求说明文档.md
    ├── 开发设计文档.md
    ├── 开发任务清单.md
    ├── 图片资源说明.md
    └── user_rule.md
```

## 🔧 开发环境

无需安装额外依赖，使用任意代码编辑器修改 HTML/CSS/JS 即可。

```bash
# 修改代码后，刷新浏览器即可查看效果
# 若使用本地 HTTP 服务，修改后刷新 http://localhost:8080
```

## 📝 相关文档

| 文档 | 说明 |
|------|------|
| `doc/开发设计文档.md` | 工程架构、页面设计、实现原则 |
| `doc/开发任务清单.md` | 开发任务与自测清单 |
| `doc/需求说明与技术栈.md` | 需求与技术栈说明 |
| `doc/图片资源说明.md` | 图片路径与生成提示词 |

## 📄 许可证

MIT

---

**项目作者**: jiajing(jiajing@163.com)  
**最后更新**: 2025-02-13

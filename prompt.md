开发一个简单的Next.js应用，用于管理一个MySQL数据库中的植物列表数据，应用需要包含以下功能：
1. 数据库的敏感信息需要通过环境变量获取，环境变量包括：
 - `MYSQL_HOST`：数据库主机
 - `MYSQL_PORT`：数据库端口
 - `MYSQL_USER`：数据库用户名
 - `MYSQL_PASSWORD`：数据库密码
 - `MYSQL_DATABASE`：数据库名称
2. 数据库的连接需要使用Dribble这个ORM库，连接字符串需要使用环境变量获取。同时创建对应的初始化schema、迁移命令，写到package.json和README.md中
3. 存储表叫做plants，字段包括：plant_id, plant_name, plant_description, plant_image, plant_price, 
4. 运行用户增加、删除、编辑、查询植物数据，并能够通过前端页面进行操作
5. 创建对应的api接口，能够通过api接口进行操作，使用Next.js的API路由
6. 用户无需登录，首页就是管理页面，就只有这个简单的页面
7. 使用Tailwind CSS + Shadcn UI进行样式设计



# Multi-Agent Ops MVP

## 功能

- FastAPI 后端
- React 前端
- Multi-Agent Workflow
- 自动运营分析
- 自动策略生成
- 自动报告输出

---

## 启动后端

```bash
cd backend

pip install -r requirements.txt

uvicorn app.main:app --reload
```

---

## 启动前端

```bash
cd frontend

npm install

npm run dev
```

---

## API

POST /run

返回：

- 数据分析
- 运营策略
- 自动报告
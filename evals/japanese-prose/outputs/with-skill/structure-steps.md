1. PostgreSQLのコンテナを起動する。

```
docker run --name pg -e POSTGRES_PASSWORD=pass -p 5432:5432 -d postgres:16
```

2. 起動を確かめる。`docker logs pg` に準備完了のログが出ればよい。
3. psqlで接続する。

```
psql -h localhost -p 5432 -U postgres
```

4. 接続を確かめる。`SELECT 1;` が 1 を返せば成功。

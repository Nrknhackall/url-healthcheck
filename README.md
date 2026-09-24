# url-healthcheck

HTTPヘルスチェックの結果を、ステータスコードと応答時間から `healthy`・`degraded`・`unhealthy` に分類するドメイン部品です。ネットワークアクセスを含む実行部分と判定ロジックを分離し、テストを安定させています。

```bash
node --test test/*.test.mjs
```

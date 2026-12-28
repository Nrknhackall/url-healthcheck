# url-healthcheck

HTTPヘルスチェックの結果を、ステータスコードと応答時間から `healthy`・`degraded`・`unhealthy` に分類するドメイン部品です。ネットワークアクセスを含む実行部分と判定ロジックを分離し、テストを安定させています。

既定では、2xx/3xxかつ1,000ms未満を`healthy`、1,000ms以上5,000ms未満の2xx/3xxまたは5,000ms未満の5xxを`degraded`、4xxなどの失敗または5,000ms以上の応答を`unhealthy`と判定します。`classify(response, { degradedAfterMs, unhealthyAfterMs })`でレイテンシ境界を変更できます。`durationMs`には有限の0以上の数値を渡してください。

```bash
node --test test/*.test.mjs
```

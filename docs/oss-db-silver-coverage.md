# OSS-DB Silver Ver.3.0 収録・検証記録

[公式出題範囲](https://oss-db.jp/outline/silver) と [公式例題の論点](https://oss-db.jp/measures/sample) に照らし、独自の用語・構文想起問題197問と応用問題55問を作成した。再利用許諾が確認できない実過去問・公式例題本文の転載や翻案は行っていない。60%・90%はアプリの練習判定であり、公式試験の採点を再現するものではない。

公式範囲はPostgreSQL 12以降、2023年2月時点の注記では14まで。版依存の問題は設問に具体的な版を指定する。14は現在の本番環境への推奨バージョンではない。既存FE580問の配列と全データを維持（基準コミット 1358eae28f6d1b85a9ef9cd08837aaa534650129 と比較し、型注釈以外が一致）。

### 基礎編（197問）

出題範囲（Ver.3.0）の公式ページを確認し、各小項目に対して独自の用語・構文想起問題を登録した。各設問の根拠は下表のとおり。SQLの実行結果を答える設問は作っていない。

| 小項目 | 件数 |
|---|---:|
| S1.1 | 6 |
| S1.2 | 9 |
| S2.1 | 5 |
| S2.2 | 14 |
| S2.3 | 17 |
| S2.4 | 15 |
| S2.5 | 18 |
| S3.1 | 74 |
| S3.2 | 26 |
| S3.3 | 13 |

| ID（oss-db-basic-を省略） | 論点（正答） | 根拠 |
|---|---|---|
| license | PostgreSQL License | [公式資料](https://www.postgresql.org/about/licence/) |
| major-version | メジャー | [公式資料](https://www.postgresql.org/support/versioning/) |
| minor-version | マイナー | [公式資料](https://www.postgresql.org/support/versioning/) |
| bug-report | 報告 | [公式資料](https://www.postgresql.org/support/submitbug/) |
| community | コミュニティ | [公式資料](https://www.postgresql.org/community/) |
| support-policy | 5 | [公式資料](https://www.postgresql.org/support/versioning/) |
| dbms | DBMS | [公式資料](https://www.postgresql.org/docs/14/tutorial-concepts.html) |
| relation | リレーション | [公式資料](https://www.postgresql.org/docs/14/tutorial-concepts.html) |
| ddl | DDL | [公式資料](https://oss-db.jp/outline/silver) |
| dml | DML | [公式資料](https://oss-db.jp/outline/silver) |
| dcl | DCL | [公式資料](https://oss-db.jp/outline/silver) |
| normalization | 正規化 | [公式資料](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) |
| first-normal-form | 1 | [公式資料](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) |
| second-normal-form | 2 | [公式資料](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) |
| third-normal-form | 3 | [公式資料](https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description) |
| initdb | initdb | [公式資料](https://www.postgresql.org/docs/14/app-initdb.html) |
| pgdata | PGDATA | [公式資料](https://www.postgresql.org/docs/14/storage-file-layout.html) |
| template0 | template0 | [公式資料](https://www.postgresql.org/docs/14/manage-ag-templatedbs.html) |
| template1 | template1 | [公式資料](https://www.postgresql.org/docs/14/manage-ag-templatedbs.html) |
| cluster | クラスタ | [公式資料](https://www.postgresql.org/docs/14/creating-cluster.html) |
| pg-ctl | pg_ctl | [公式資料](https://www.postgresql.org/docs/14/app-pg-ctl.html) |
| createuser | createuser | [公式資料](https://www.postgresql.org/docs/14/app-createuser.html) |
| dropuser | dropuser | [公式資料](https://www.postgresql.org/docs/14/app-dropuser.html) |
| createdb | createdb | [公式資料](https://www.postgresql.org/docs/14/app-createdb.html) |
| dropdb | dropdb | [公式資料](https://www.postgresql.org/docs/14/app-dropdb.html) |
| psql | psql | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| pg-config | pg_config | [公式資料](https://www.postgresql.org/docs/14/app-pgconfig.html) |
| pg-controldata | pg_controldata | [公式資料](https://www.postgresql.org/docs/14/app-pgcontroldata.html) |
| pg-isready | pg_isready | [公式資料](https://www.postgresql.org/docs/14/app-pg-isready.html) |
| pg-resetwal | pg_resetwal | [公式資料](https://www.postgresql.org/docs/14/app-pgresetwal.html) |
| meta-list | \l | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| meta-describe | \d | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| meta-quit | \q | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| meta-connect | \c | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| postgresql-conf | postgresql.conf | [公式資料](https://www.postgresql.org/docs/14/config-setting.html) |
| pg-hba-conf | pg_hba.conf | [公式資料](https://www.postgresql.org/docs/14/auth-pg-hba-conf.html) |
| reload | reload | [公式資料](https://www.postgresql.org/docs/14/app-pg-ctl.html) |
| restart | restart | [公式資料](https://www.postgresql.org/docs/14/app-pg-ctl.html) |
| pg-settings | pg_settings | [公式資料](https://www.postgresql.org/docs/14/view-pg-settings.html) |
| set | SET | [公式資料](https://www.postgresql.org/docs/14/sql-set.html) |
| show | SHOW | [公式資料](https://www.postgresql.org/docs/14/sql-show.html) |
| listen-addresses | listen_addresses | [公式資料](https://www.postgresql.org/docs/14/runtime-config-connection.html) |
| max-connections | max_connections | [公式資料](https://www.postgresql.org/docs/14/runtime-config-connection.html) |
| log-statement | log_statement | [公式資料](https://www.postgresql.org/docs/14/runtime-config-logging.html) |
| server-port | port | [公式資料](https://www.postgresql.org/docs/14/runtime-config-connection.html) |
| statement-timeout | statement_timeout | [公式資料](https://www.postgresql.org/docs/14/runtime-config-client.html) |
| search-path | search_path | [公式資料](https://www.postgresql.org/docs/14/runtime-config-client.html) |
| auth-trust | trust | [公式資料](https://www.postgresql.org/docs/14/auth-trust.html) |
| auth-peer | peer | [公式資料](https://www.postgresql.org/docs/14/auth-peer.html) |
| auth-scram | scram-sha-256 | [公式資料](https://www.postgresql.org/docs/14/auth-password.html) |
| auth-reject | reject | [公式資料](https://www.postgresql.org/docs/14/auth-pg-hba-conf.html) |
| pg-dump | pg_dump | [公式資料](https://www.postgresql.org/docs/14/app-pgdump.html) |
| pg-dumpall | pg_dumpall | [公式資料](https://www.postgresql.org/docs/14/app-pg-dumpall.html) |
| pg-restore | pg_restore | [公式資料](https://www.postgresql.org/docs/14/app-pgrestore.html) |
| pg-basebackup | pg_basebackup | [公式資料](https://www.postgresql.org/docs/14/app-pgbasebackup.html) |
| pg-start-backup | pg_start_backup | [公式資料](https://www.postgresql.org/docs/14/functions-admin.html) |
| pg-stop-backup | pg_stop_backup | [公式資料](https://www.postgresql.org/docs/14/functions-admin.html) |
| backup-label | backup_label | [公式資料](https://www.postgresql.org/docs/14/continuous-archiving.html) |
| tablespace-map | tablespace_map | [公式資料](https://www.postgresql.org/docs/14/continuous-archiving.html) |
| pitr | PITR | [公式資料](https://www.postgresql.org/docs/14/continuous-archiving.html) |
| wal | WAL | [公式資料](https://www.postgresql.org/docs/14/wal-intro.html) |
| recovery-signal | recovery.signal | [公式資料](https://www.postgresql.org/docs/14/continuous-archiving.html) |
| copy | COPY | [公式資料](https://www.postgresql.org/docs/14/sql-copy.html) |
| meta-copy | \copy | [公式資料](https://www.postgresql.org/docs/14/app-psql.html) |
| archive-mode | archive_mode | [公式資料](https://www.postgresql.org/docs/14/runtime-config-wal.html) |
| restore-command | restore_command | [公式資料](https://www.postgresql.org/docs/14/runtime-config-wal.html) |
| pg-ctl-start | start | [公式資料](https://www.postgresql.org/docs/14/app-pg-ctl.html) |
| pg-ctl-stop | stop | [公式資料](https://www.postgresql.org/docs/14/app-pg-ctl.html) |
| create-role | ROLE | [公式資料](https://www.postgresql.org/docs/14/sql-createrole.html) |
| alter-role | ALTER | [公式資料](https://www.postgresql.org/docs/14/sql-alterrole.html) |
| drop-role | DROP | [公式資料](https://www.postgresql.org/docs/14/sql-droprole.html) |
| vacuum | VACUUM | [公式資料](https://www.postgresql.org/docs/14/sql-vacuum.html) |
| analyze | ANALYZE | [公式資料](https://www.postgresql.org/docs/14/sql-analyze.html) |
| vacuumdb | vacuumdb | [公式資料](https://www.postgresql.org/docs/14/app-vacuumdb.html) |
| autovacuum | autovacuum | [公式資料](https://www.postgresql.org/docs/14/routine-vacuuming.html) |
| current-user | CURRENT_USER | [公式資料](https://www.postgresql.org/docs/14/functions-info.html) |
| version | version | [公式資料](https://www.postgresql.org/docs/14/functions-info.html) |
| information-schema | information_schema | [公式資料](https://www.postgresql.org/docs/14/information-schema.html) |
| grant | GRANT | [公式資料](https://www.postgresql.org/docs/14/sql-grant.html) |
| revoke | REVOKE | [公式資料](https://www.postgresql.org/docs/14/sql-revoke.html) |
| pg-catalog | pg_catalog | [公式資料](https://www.postgresql.org/docs/14/catalogs.html) |
| create-user | USER | [公式資料](https://www.postgresql.org/docs/14/sql-createuser.html) |
| drop-user | USER | [公式資料](https://www.postgresql.org/docs/14/sql-dropuser.html) |
| alter-user | USER | [公式資料](https://www.postgresql.org/docs/14/sql-alteruser.html) |
| select | SELECT | [公式資料](https://www.postgresql.org/docs/14/sql-select.html) |
| insert | INSERT | [公式資料](https://www.postgresql.org/docs/14/sql-insert.html) |
| update | UPDATE | [公式資料](https://www.postgresql.org/docs/14/sql-update.html) |
| delete | DELETE | [公式資料](https://www.postgresql.org/docs/14/sql-delete.html) |
| from | FROM | [公式資料](https://www.postgresql.org/docs/14/sql-select.html) |
| join | JOIN | [公式資料](https://www.postgresql.org/docs/14/queries-table-expressions.html) |
| where | WHERE | [公式資料](https://www.postgresql.org/docs/14/sql-select.html) |
| into | INTO | [公式資料](https://www.postgresql.org/docs/14/sql-insert.html) |
| values | VALUES | [公式資料](https://www.postgresql.org/docs/14/sql-insert.html) |
| update-set | SET | [公式資料](https://www.postgresql.org/docs/14/sql-update.html) |
| limit | LIMIT | [公式資料](https://www.postgresql.org/docs/14/queries-limit.html) |
| offset | OFFSET | [公式資料](https://www.postgresql.org/docs/14/queries-limit.html) |
| order-by | ORDER BY | [公式資料](https://www.postgresql.org/docs/14/queries-order.html) |
| distinct | DISTINCT | [公式資料](https://www.postgresql.org/docs/14/queries-select-lists.html) |
| group-by | GROUP BY | [公式資料](https://www.postgresql.org/docs/14/queries-table-expressions.html) |
| having | HAVING | [公式資料](https://www.postgresql.org/docs/14/queries-table-expressions.html) |
| exists | EXISTS | [公式資料](https://www.postgresql.org/docs/14/functions-subquery.html) |
| in | IN | [公式資料](https://www.postgresql.org/docs/14/functions-comparisons.html) |
| not | NOT | [公式資料](https://www.postgresql.org/docs/14/functions-logical.html) |
| integer | INTEGER | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| smallint | SMALLINT | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| bigint | BIGINT | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| numeric | NUMERIC | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| decimal | DECIMAL | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| real | REAL | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| double-precision | DOUBLE PRECISION | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| char | CHAR | [公式資料](https://www.postgresql.org/docs/14/datatype-character.html) |
| varchar | VARCHAR | [公式資料](https://www.postgresql.org/docs/14/datatype-character.html) |
| text | TEXT | [公式資料](https://www.postgresql.org/docs/14/datatype-character.html) |
| boolean | BOOLEAN | [公式資料](https://www.postgresql.org/docs/14/datatype-boolean.html) |
| date | DATE | [公式資料](https://www.postgresql.org/docs/14/datatype-datetime.html) |
| time | TIME | [公式資料](https://www.postgresql.org/docs/14/datatype-datetime.html) |
| timestamp | TIMESTAMP | [公式資料](https://www.postgresql.org/docs/14/datatype-datetime.html) |
| interval | INTERVAL | [公式資料](https://www.postgresql.org/docs/14/datatype-datetime.html) |
| identity | IDENTITY | [公式資料](https://www.postgresql.org/docs/14/sql-createtable.html) |
| serial | SERIAL | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| bigserial | BIGSERIAL | [公式資料](https://www.postgresql.org/docs/14/datatype-numeric.html) |
| bytea | BYTEA | [公式資料](https://www.postgresql.org/docs/14/datatype-binary.html) |
| json | JSON | [公式資料](https://www.postgresql.org/docs/14/datatype-json.html) |
| jsonb | JSONB | [公式資料](https://www.postgresql.org/docs/14/datatype-json.html) |
| null | NULL | [公式資料](https://www.postgresql.org/docs/14/functions-comparison.html) |
| create-table | CREATE TABLE | [公式資料](https://www.postgresql.org/docs/14/sql-createtable.html) |
| alter-table | ALTER TABLE | [公式資料](https://www.postgresql.org/docs/14/sql-altertable.html) |
| drop-table | DROP TABLE | [公式資料](https://www.postgresql.org/docs/14/sql-droptable.html) |
| primary-key | PRIMARY KEY | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| foreign-key | FOREIGN KEY | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| references | REFERENCES | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| unique | UNIQUE | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| not-null | NOT NULL | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| check | CHECK | [公式資料](https://www.postgresql.org/docs/14/ddl-constraints.html) |
| default | DEFAULT | [公式資料](https://www.postgresql.org/docs/14/ddl-default.html) |
| create-index | CREATE INDEX | [公式資料](https://www.postgresql.org/docs/14/sql-createindex.html) |
| create-view | CREATE VIEW | [公式資料](https://www.postgresql.org/docs/14/sql-createview.html) |
| materialized-view | MATERIALIZED VIEW | [公式資料](https://www.postgresql.org/docs/14/sql-creatematerializedview.html) |
| refresh-materialized | REFRESH | [公式資料](https://www.postgresql.org/docs/14/sql-refreshmaterializedview.html) |
| trigger | TRIGGER | [公式資料](https://www.postgresql.org/docs/14/sql-createtrigger.html) |
| sequence | SEQUENCE | [公式資料](https://www.postgresql.org/docs/14/sql-createsequence.html) |
| schema | SCHEMA | [公式資料](https://www.postgresql.org/docs/14/sql-createschema.html) |
| tablespace | TABLESPACE | [公式資料](https://www.postgresql.org/docs/14/sql-createtablespace.html) |
| partition-by | PARTITION BY | [公式資料](https://www.postgresql.org/docs/14/sql-createtable.html) |
| partition-of | PARTITION OF | [公式資料](https://www.postgresql.org/docs/14/sql-createtable.html) |
| attach-partition | ATTACH PARTITION | [公式資料](https://www.postgresql.org/docs/14/sql-altertable.html) |
| detach-partition | DETACH PARTITION | [公式資料](https://www.postgresql.org/docs/14/sql-altertable.html) |
| function | FUNCTION | [公式資料](https://www.postgresql.org/docs/14/sql-createfunction.html) |
| procedure | PROCEDURE | [公式資料](https://www.postgresql.org/docs/14/sql-createprocedure.html) |
| call | CALL | [公式資料](https://www.postgresql.org/docs/14/sql-call.html) |
| plpgsql | PL/pgSQL | [公式資料](https://www.postgresql.org/docs/14/plpgsql.html) |
| streaming-replication | ストリーミング | [公式資料](https://www.postgresql.org/docs/14/warm-standby.html) |
| logical-replication | ロジカル | [公式資料](https://www.postgresql.org/docs/14/logical-replication.html) |
| publication | PUBLICATION | [公式資料](https://www.postgresql.org/docs/14/sql-createpublication.html) |
| subscription | SUBSCRIPTION | [公式資料](https://www.postgresql.org/docs/14/sql-createsubscription.html) |
| jsonpath | JSONPATH | [公式資料](https://www.postgresql.org/docs/14/datatype-json.html) |
| character | CHARACTER | [公式資料](https://www.postgresql.org/docs/14/datatype-character.html) |
| character-varying | CHARACTER VARYING | [公式資料](https://www.postgresql.org/docs/14/datatype-character.html) |
| count | count | [公式資料](https://www.postgresql.org/docs/14/functions-aggregate.html) |
| sum | sum | [公式資料](https://www.postgresql.org/docs/14/functions-aggregate.html) |
| avg | avg | [公式資料](https://www.postgresql.org/docs/14/functions-aggregate.html) |
| max | max | [公式資料](https://www.postgresql.org/docs/14/functions-aggregate.html) |
| min | min | [公式資料](https://www.postgresql.org/docs/14/functions-aggregate.html) |
| char-length | char_length | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| lower | lower | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| upper | upper | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| substring | substring | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| replace | replace | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| trim | trim | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| like | LIKE | [公式資料](https://www.postgresql.org/docs/14/functions-matching.html) |
| similar-to | SIMILAR TO | [公式資料](https://www.postgresql.org/docs/14/functions-matching.html) |
| age | age | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| now | now | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| current-date | CURRENT_DATE | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| current-timestamp | CURRENT_TIMESTAMP | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| statement-timestamp | statement_timestamp | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| clock-timestamp | clock_timestamp | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| current-time | CURRENT_TIME | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| extract | EXTRACT | [公式資料](https://www.postgresql.org/docs/14/functions-datetime.html) |
| to-char | to_char | [公式資料](https://www.postgresql.org/docs/14/functions-formatting.html) |
| abs | abs | [公式資料](https://www.postgresql.org/docs/14/functions-math.html) |
| mod | mod | [公式資料](https://www.postgresql.org/docs/14/functions-math.html) |
| concat-operator | 連結 | [公式資料](https://www.postgresql.org/docs/14/functions-string.html) |
| regex-operator | 正規表現 | [公式資料](https://www.postgresql.org/docs/14/functions-matching.html) |
| begin | BEGIN | [公式資料](https://www.postgresql.org/docs/14/sql-begin.html) |
| commit | COMMIT | [公式資料](https://www.postgresql.org/docs/14/sql-commit.html) |
| rollback | ROLLBACK | [公式資料](https://www.postgresql.org/docs/14/sql-rollback.html) |
| savepoint | SAVEPOINT | [公式資料](https://www.postgresql.org/docs/14/sql-savepoint.html) |
| set-transaction | SET TRANSACTION | [公式資料](https://www.postgresql.org/docs/14/sql-set-transaction.html) |
| read-committed | READ COMMITTED | [公式資料](https://www.postgresql.org/docs/14/transaction-iso.html) |
| repeatable-read | REPEATABLE READ | [公式資料](https://www.postgresql.org/docs/14/transaction-iso.html) |
| serializable | SERIALIZABLE | [公式資料](https://www.postgresql.org/docs/14/transaction-iso.html) |
| lock-table | LOCK TABLE | [公式資料](https://www.postgresql.org/docs/14/sql-lock.html) |
| for-update | FOR UPDATE | [公式資料](https://www.postgresql.org/docs/14/sql-select.html) |
| for-share | FOR SHARE | [公式資料](https://www.postgresql.org/docs/14/sql-select.html) |
| deadlock | デッドロック | [公式資料](https://www.postgresql.org/docs/14/explicit-locking.html) |
| read-uncommitted | READ UNCOMMITTED | [公式資料](https://www.postgresql.org/docs/14/transaction-iso.html) |

版による相違：PostgreSQL 14 の pg_start_backup / pg_stop_backup、recovery.signal を明示。15 のバックアップ関数名変更は [15 リリースノート](https://www.postgresql.org/docs/15/release-15.html) 参照。
未収録：全てのALTER/DROP派生構文は個別問題にしていない（CREATEの対象・ALTER/DROPの基本構文を別問で扱う）。演算子の縦棒2個・チルダは固定記号のみを解答にできないので用途を問う。SQLの語句及び識別子は大文字・小文字の指定ヒントを付ける。

基礎編の197問はすべて用語・構文の想起で、実行結果の値を問う設問はない。197問の正答・入力パターン、ID・問題文の一意性を確認。109種類の参照先はHTTP 200を確認。管理コマンドそのものの実行は実践編の確認と区別する。

## 実践編

公式範囲 Ver.3.0に従う。S1.1=4問、S1.2=5問、S2.1=2問、S2.2=5問、S2.3=5問、S2.4=7問、S2.5=7問、S3.1=16問、S3.2=2問、S3.3=2問（計55問、全問独自作成）

正答なしで問題文から解き直し、公式資料と版差を照合。SQL結果15問と独立2セッションの分離レベル2問は、隔離した PostgreSQL 14.25 (Debian 14.25-1.pgdg13+1) の実行結果と一致。管理操作も使い捨てクラスタで確認。バックアップ関数名の版差は PostgreSQL 15.20 (Debian 15.20-1.pgdg13+1) のカタログも照合した。PITRの指定時刻への完全復旧、実際のロジカルレプリケーション構築、SQLの分類・ライセンス・正規化は公式資料による確認であり実環境での復旧・配信は未実行。

|小項目|問題ID|論点（答え）|公式資料|検証結果|
|---|---|---|---|---|
|S1.1|oss-db-practical-license-commercial|できる|[根拠](https://www.postgresql.org/about/licence/)|公式資料照合（実行結果を問う問題ではない）|
|S1.1|oss-db-practical-major-version|メジャー|[根拠](https://www.postgresql.org/support/versioning/)|公式資料照合（実行結果を問う問題ではない）|
|S1.1|oss-db-practical-minor-upgrade|マイナー|[根拠](https://www.postgresql.org/support/versioning/)|公式資料照合（実行結果を問う問題ではない）|
|S1.1|oss-db-practical-support-period|5|[根拠](https://www.postgresql.org/support/versioning/)|公式資料照合（実行結果を問う問題ではない）|
|S1.2|oss-db-practical-column-add|DDL|[根拠](https://oss-db.jp/faq)|公式資料照合（実行結果を問う問題ではない）|
|S1.2|oss-db-practical-modify-row|DML|[根拠](https://oss-db.jp/faq)|公式資料照合（実行結果を問う問題ではない）|
|S1.2|oss-db-practical-grant-class|DCL|[根拠](https://oss-db.jp/faq)|公式資料照合（実行結果を問う問題ではない）|
|S1.2|oss-db-practical-foreign-reference|FOREIGN KEY|[根拠](https://www.postgresql.org/docs/14/ddl-constraints.html)|PG 14.25：'1'|
|S1.2|oss-db-practical-second-normal-form|2|[根拠](https://oss-db.jp/dojo/dojo_info_04)|公式資料照合（実行結果を問う問題ではない）|
|S2.1|oss-db-practical-init-empty|initdb|[根拠](https://www.postgresql.org/docs/14/app-initdb.html)|PG 14.25：initdb成功、PG_VERSION=14|
|S2.1|oss-db-practical-clean-template|template0|[根拠](https://www.postgresql.org/docs/14/manage-ag-templatedbs.html)|PG 14.25：'1'|
|S2.2|oss-db-practical-readiness|pg_isready|[根拠](https://www.postgresql.org/docs/14/app-pg-isready.html)|PG 14.25：'True'|
|S2.2|oss-db-practical-headers-path|pg_config|[根拠](https://www.postgresql.org/docs/14/app-pgconfig.html)|PG 14.25：'True'|
|S2.2|oss-db-practical-roles-shell|createuser|[根拠](https://www.postgresql.org/docs/14/app-createuser.html)|PG 14.25：'1'|
|S2.2|oss-db-practical-describe-table|\d|[根拠](https://www.postgresql.org/docs/14/app-psql.html)|PG 14.25：'True'|
|S2.2|oss-db-practical-cluster-control-data|pg_controldata|[根拠](https://www.postgresql.org/docs/14/app-pgcontroldata.html)|PG 14.25：'True'|
|S2.3|oss-db-practical-listen-address|listen_addresses|[根拠](https://www.postgresql.org/docs/14/runtime-config-connection.html)|PG 14.25：'1'|
|S2.3|oss-db-practical-hba-first|しっぱい|[根拠](https://www.postgresql.org/docs/14/auth-pg-hba-conf.html)|PG 14.25：誤ったパスワードで認証失敗、後続trust行へ移らず|
|S2.3|oss-db-practical-reload-config|reload|[根拠](https://www.postgresql.org/docs/14/app-pg-ctl.html)|PG 14.25：コマンド成功|
|S2.3|oss-db-practical-session-setting|SHOW|[根拠](https://www.postgresql.org/docs/14/sql-show.html)|PG 14.25：'4MB'|
|S2.3|oss-db-practical-config-catalog|pg_settings|[根拠](https://www.postgresql.org/docs/14/view-pg-settings.html)|PG 14.25：'1'|
|S2.4|oss-db-practical-archive-restore|pg_restore|[根拠](https://www.postgresql.org/docs/14/app-pgrestore.html)|PG 14.25：'8'|
|S2.4|oss-db-practical-globals-backup|pg_dumpall|[根拠](https://www.postgresql.org/docs/14/app-pg-dumpall.html)|PG 14.25：'True'|
|S2.4|oss-db-practical-physical-base|pg_basebackup|[根拠](https://www.postgresql.org/docs/14/app-pgbasebackup.html)|PG 14.25：pg_basebackup成功、pg_verifybackupでマニフェスト検証成功|
|S2.4|oss-db-practical-restore-time|PITR|[根拠](https://www.postgresql.org/docs/14/continuous-archiving.html)|公式資料照合（実行結果を問う問題ではない）|
|S2.4|oss-db-practical-recovery-file|recovery.signal|[根拠](https://www.postgresql.org/docs/14/continuous-archiving.html)|PG 14.25：復元用別クラスタで起動ログ「starting archive recovery」確認|
|S2.4|oss-db-practical-copy-client|\copy|[根拠](https://www.postgresql.org/docs/14/app-psql.html)|PG 14.25：'9'|
|S2.4|oss-db-practical-start-backup-14|pg_start_backup|[根拠](https://www.postgresql.org/docs/14/functions-admin.html)|PG 14.25：旧関数シグネチャ存在 true、PG 15.20：旧 false・新 true（バックアップ関数の直接実行なし）|
|S2.5|oss-db-practical-grant-read|SELECT|[根拠](https://www.postgresql.org/docs/14/sql-grant.html)|PG 14.25：'t'|
|S2.5|oss-db-practical-remove-grant|REVOKE|[根拠](https://www.postgresql.org/docs/14/sql-revoke.html)|PG 14.25：'f'|
|S2.5|oss-db-practical-logins|LOGIN|[根拠](https://www.postgresql.org/docs/14/sql-alterrole.html)|PG 14.25：'t'|
|S2.5|oss-db-practical-stats-maintain|ANALYZE|[根拠](https://www.postgresql.org/docs/14/sql-analyze.html)|PG 14.25：コマンド成功|
|S2.5|oss-db-practical-compact-table|VACUUM FULL|[根拠](https://www.postgresql.org/docs/14/sql-vacuum.html)|PG 14.25：コマンド成功|
|S2.5|oss-db-practical-catalog-info|information_schema|[根拠](https://www.postgresql.org/docs/14/information-schema.html)|PG 14.25：'1'|
|S2.5|oss-db-practical-autovacuum-on|autovacuum|[根拠](https://www.postgresql.org/docs/14/runtime-config-autovacuum.html)|PG 14.25：'1'|
|S3.1|oss-db-practical-join-count|3|[根拠](https://www.postgresql.org/docs/14/queries-table-expressions.html)|PG 14.25：'3'|
|S3.1|oss-db-practical-left-join-count|3|[根拠](https://www.postgresql.org/docs/14/queries-table-expressions.html)|PG 14.25：'3'|
|S3.1|oss-db-practical-not-in-null|0|[根拠](https://www.postgresql.org/docs/14/functions-subquery.html)|PG 14.25：'0'|
|S3.1|oss-db-practical-not-exists-null|1|[根拠](https://www.postgresql.org/docs/14/functions-subquery.html)|PG 14.25：'1'|
|S3.1|oss-db-practical-order-offset|4|[根拠](https://www.postgresql.org/docs/14/queries-limit.html)|PG 14.25：'4'|
|S3.1|oss-db-practical-having-groups|2|[根拠](https://www.postgresql.org/docs/14/queries-table-expressions.html)|PG 14.25：'2'|
|S3.1|oss-db-practical-distinct-null|3|[根拠](https://www.postgresql.org/docs/14/queries-select-lists.html)|PG 14.25：'3'|
|S3.1|oss-db-practical-numeric-round|13|[根拠](https://www.postgresql.org/docs/14/datatype-numeric.html)|PG 14.25：'13'|
|S3.1|oss-db-practical-unique-null-pg14|2|[根拠](https://www.postgresql.org/docs/14/ddl-constraints.html)|PG 14.25：'2'|
|S3.1|oss-db-practical-crud-update|10|[根拠](https://www.postgresql.org/docs/14/sql-update.html)|PG 14.25：10|
|S3.1|oss-db-practical-crud-delete|1|[根拠](https://www.postgresql.org/docs/14/sql-delete.html)|PG 14.25：1|
|S3.1|oss-db-practical-index-lookup|インデックス|[根拠](https://www.postgresql.org/docs/14/indexes-intro.html)|PG 14.25：CREATE INDEXで索引1件作成|
|S3.1|oss-db-practical-physical-view|マテリアライズドビュー|[根拠](https://www.postgresql.org/docs/14/rules-materializedviews.html)|PG 14.25：'3'|
|S3.1|oss-db-practical-sequence-next|11|[根拠](https://www.postgresql.org/docs/14/functions-sequence.html)|PG 14.25：'11'|
|S3.1|oss-db-practical-partition-route|2|[根拠](https://www.postgresql.org/docs/14/ddl-partitioning.html)|PG 14.25：'2'|
|S3.1|oss-db-practical-logical-replica|ロジカル|[根拠](https://www.postgresql.org/docs/14/logical-replication.html)|公式資料照合（実行結果を問う問題ではない）|
|S3.2|oss-db-practical-count-not-null|2|[根拠](https://www.postgresql.org/docs/14/functions-aggregate.html)|PG 14.25：'2'|
|S3.2|oss-db-practical-substring-result|BCD|[根拠](https://www.postgresql.org/docs/14/functions-string.html)|PG 14.25：'BCD'|
|S3.3|oss-db-practical-rr-first-query|9|[根拠](https://www.postgresql.org/docs/14/transaction-iso.html)|PG 14.25：'9'|
|S3.3|oss-db-practical-rr-second-query|7|[根拠](https://www.postgresql.org/docs/14/transaction-iso.html)|PG 14.25：'7'|

## SQL実行結果の再現

PostgreSQL 14.25 の使い捨て検証環境（127.0.0.1限定）で、以下の各SQLを独立した接続で実行した。各設問の前提と結果は一致。

- `oss-db-practical-join-count`：3

```sql
WITH a(id) AS (VALUES (1),(2)), b(id) AS (VALUES (1),(1),(2),(3)) SELECT count(*) FROM a JOIN b USING(id);
```

- `oss-db-practical-left-join-count`：3

```sql
WITH a(id) AS (VALUES (1),(2),(3)), b(id) AS (VALUES (1),(3)) SELECT count(*) FROM a LEFT JOIN b USING(id);
```

- `oss-db-practical-not-in-null`：0

```sql
WITH a(id) AS (VALUES (1),(2)), b(id) AS (VALUES (1),(NULL::integer)) SELECT count(*) FROM a WHERE id NOT IN (SELECT id FROM b);
```

- `oss-db-practical-not-exists-null`：1

```sql
WITH a(id) AS (VALUES (1),(2)), b(id) AS (VALUES (2),(NULL::integer)) SELECT count(*) FROM a WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.id=a.id);
```

- `oss-db-practical-order-offset`：4

```sql
WITH t(n) AS (VALUES (1),(4),(7),(9)) SELECT n FROM t ORDER BY n DESC LIMIT 1 OFFSET 2;
```

- `oss-db-practical-having-groups`：2

```sql
WITH t(g) AS (VALUES ('A'),('A'),('B'),('C'),('C')) SELECT count(*) FROM (SELECT g FROM t GROUP BY g HAVING count(*)>=2) s;
```

- `oss-db-practical-distinct-null`：3

```sql
WITH t(n) AS (VALUES (2),(2),(7),(NULL::integer),(NULL::integer)) SELECT count(*) FROM (SELECT DISTINCT n FROM t) s;
```

- `oss-db-practical-numeric-round`：13

```sql
SELECT CAST(12.7 AS numeric(3,0));
```

- `oss-db-practical-unique-null-pg14`：2

```sql
CREATE TEMP TABLE t(n integer UNIQUE); INSERT INTO t VALUES (NULL),(NULL); SELECT count(*) FROM t;
```

- `oss-db-practical-sequence-next`：11

```sql
CREATE TEMP SEQUENCE s START WITH 10 INCREMENT BY 1; SELECT nextval('s') AS first
\gset
SELECT nextval('s');
```

- `oss-db-practical-partition-route`：2

```sql
CREATE TEMP TABLE parent(n int) PARTITION BY RANGE(n); CREATE TEMP TABLE p1 PARTITION OF parent FOR VALUES FROM (0) TO (10); CREATE TEMP TABLE p2 PARTITION OF parent FOR VALUES FROM (10) TO (20); INSERT INTO parent VALUES(10); SELECT substring(tableoid::regclass::text FROM 2) FROM parent;
```

- `oss-db-practical-count-not-null`：2

```sql
WITH t(n) AS (VALUES (NULL::integer),(4),(NULL::integer),(5)) SELECT count(n) FROM t;
```

- `oss-db-practical-substring-result`：BCD

```sql
SELECT substring('ABCDE' FROM 2 FOR 3);
```

- `oss-db-practical-crud-update`：10

```sql
CREATE TEMP TABLE t(id int,n int); INSERT INTO t VALUES(1,7),(2,3); UPDATE t SET n=n+3 WHERE id=1; SELECT n FROM t WHERE id=1;
```

- `oss-db-practical-crud-delete`：1

```sql
CREATE TEMP TABLE t(n int); INSERT INTO t VALUES(1),(3),(5),(7); DELETE FROM t WHERE n>=3; SELECT count(*) FROM t;
```

REPEATABLE READの2問は別々のpsql接続を使用。接続AのBEGIN完了後、接続Bで7→9に更新してCOMMIT完了を確認し、Aの初回SELECTで9を確認。初期値を7に戻し、Aで最初にSELECT=7、Bの更新COMMIT完了後のAの再SELECTも7を確認。固定時間のsleepや単一接続に依存しない。

import type { OssDbSource, Question } from './types.js';

export const ossDbPracticalQuestions: readonly Question<OssDbSource>[] = [
  {
    "id": "oss-db-practical-license-commercial",
    "prompt": "自社の有償製品にPostgreSQLを同梱したい。ライセンスの著作権表示等の条件を守れば商用配布はできるか。「できる」「できない」のどちらか。",
    "answer": "できる",
    "reading": "できる",
    "input": "できる",
    "hint": null,
    "explanation": "PostgreSQL Licenseは利用目的を制限せず、条件を守れば有償製品への同梱も可能。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/about/licence/"
    }
  },
  {
    "id": "oss-db-practical-major-version",
    "prompt": "PostgreSQL 13.8から14.2への更新を計画している。この更新で変わるバージョンの区分は何か。カタカナで答えよ。",
    "answer": "メジャー",
    "reading": "メジャー",
    "input": "メジャー",
    "hint": null,
    "explanation": "10以降は先頭の数がメジャーバージョンを示す。13→14はメジャー更新で、データの移行が必要となる。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-practical-minor-upgrade",
    "prompt": "PostgreSQL 14.5から14.8へ、不具合やセキュリティ修正を適用する。この更新の区分をカタカナで答えよ。",
    "answer": "マイナー",
    "reading": "マイナー",
    "input": "マイナー",
    "hint": null,
    "explanation": "同一メジャーの末尾の数字の変更はマイナー更新。通常はダンプ・リストアを必要としない。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-practical-support-period",
    "prompt": "運用計画で、PostgreSQLの新しいメジャーバージョンについてコミュニティの通常のサポート期間を見積もる。初回リリースから原則何年か。数字のみ。",
    "answer": "5",
    "reading": "ご",
    "input": "5",
    "hint": null,
    "explanation": "コミュニティのメジャーバージョンのサポート期間は原則5年。終了後は新たな修正リリースが提供されない。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-practical-column-add",
    "prompt": "既存の顧客テーブルに列を加えるALTER TABLEを実行する。DDL/DML/DCLのどの分類か。",
    "answer": "DDL",
    "reading": "ディーディーエル",
    "input": "DDL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "テーブル構造を変更するALTER TABLEはデータ定義言語（DDL）。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/faq"
    }
  },
  {
    "id": "oss-db-practical-modify-row",
    "prompt": "商品の数量をUPDATEで変更する処理について、DDL/DML/DCLのどの分類か。",
    "answer": "DML",
    "reading": "ディーエムエル",
    "input": "DML",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "既存の行のデータを変更するUPDATEはDML。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/faq"
    }
  },
  {
    "id": "oss-db-practical-grant-class",
    "prompt": "運用担当者に特定のテーブルを読む権限をGRANTで与える。DDL/DML/DCLのどの分類か。",
    "answer": "DCL",
    "reading": "ディーシーエル",
    "input": "DCL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "権限を制御するGRANTはDCL。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/faq"
    }
  },
  {
    "id": "oss-db-practical-foreign-reference",
    "prompt": "注文表の顧客IDに、顧客表に存在するIDだけを許可したい。CREATE TABLEで指定する英語の制約名（2語）は何か。",
    "answer": "FOREIGN KEY",
    "reading": "フォーリンキー",
    "input": "FOREIGNKEY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "FOREIGN KEYは参照先の行の存在を保証する制約。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    },
    "inputPattern": "□□□□□□□ □□□"
  },
  {
    "id": "oss-db-practical-second-normal-form",
    "prompt": "施設予約表の複合主キーは（施設ID、日付）で、施設名は施設IDだけに従属する。第1正規形にした後、施設名を施設表へ分離して非キー属性の部分関数従属をなくした。この操作の目的は第何正規形か。数字のみ。",
    "answer": "2",
    "reading": "に",
    "input": "2",
    "hint": null,
    "explanation": "複合キーの一部分への非キー属性の従属を排除する第2正規化。第3正規形ではさらに推移的な従属を排除する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/dojo/dojo_info_04"
    }
  },
  {
    "id": "oss-db-practical-init-empty",
    "prompt": "新たな空のデータディレクトリにデータベースクラスタを作る。PostgreSQL標準の初期化コマンド名を答えよ。",
    "answer": "initdb",
    "reading": "イニットディービー",
    "input": "initdb",
    "hint": "半角英小文字で入力。",
    "explanation": "initdbは共有システムカタログと初期データベースを備えたクラスタを初期化する。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/app-initdb.html"
    }
  },
  {
    "id": "oss-db-practical-clean-template",
    "prompt": "template1に管理者が追加した表を引き継がず、純粋な初期状態のテンプレートからDBを作成したい。標準のテンプレートDB名は何か。",
    "answer": "template0",
    "reading": "テンプレートゼロ",
    "input": "template0",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "template0は初期状態を保つため、template1へのローカルな追加を取り込まない。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/manage-ag-templatedbs.html"
    }
  },
  {
    "id": "oss-db-practical-readiness",
    "prompt": "監視に接続先サーバーが接続を受け付けているかを確認するため、専用の標準ユーティリティを使う。名前は何か。",
    "answer": "pg_isready",
    "reading": "ピージー・イズレディ",
    "input": "pgisready",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_isreadyは接続受付の状態を終了コード等で通知する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pg-isready.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-practical-headers-path",
    "prompt": "C言語の拡張をビルドするため、インストール済みPostgreSQLのヘッダやライブラリのディレクトリを取得したい。専用のコマンドは何か。",
    "answer": "pg_config",
    "reading": "ピージー・コンフィグ",
    "input": "pgconfig",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_configはインストール時に定まったパスやビルド設定等を表示する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pgconfig.html"
    },
    "inputPattern": "□□_□□□□□□"
  },
  {
    "id": "oss-db-practical-roles-shell",
    "prompt": "OSのシェルから、SQLを直接書かずにデータベースロールを新規作成する。標準の専用クライアント名は何か。",
    "answer": "createuser",
    "reading": "クリエイトユーザー",
    "input": "createuser",
    "hint": "半角英小文字で入力。",
    "explanation": "createuserはCREATE ROLEを発行する標準クライアント。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-createuser.html"
    }
  },
  {
    "id": "oss-db-practical-describe-table",
    "prompt": "psql上で、既知の表 t の列名や型、制約等を短いメタコマンドで表示する。空欄に入るメタコマンドを答えよ：□ t（バックスラッシュと英小文字1文字）。",
    "answer": "\\d",
    "reading": "バックスラッシュ・ディー",
    "input": "d",
    "hint": "半角英小文字で入力。",
    "explanation": "\\d t は表の詳細を表示する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□"
  },
  {
    "id": "oss-db-practical-cluster-control-data",
    "prompt": "データディレクトリのチェックポイント情報、クラスタ状態などを表示する標準の専用コマンドは何か。",
    "answer": "pg_controldata",
    "reading": "ピージー・コントロールデータ",
    "input": "pgcontroldata",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_controldataはクラスタの制御ファイルの情報を表示する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pgcontroldata.html"
    },
    "inputPattern": "□□_□□□□□□□□□□□"
  },
  {
    "id": "oss-db-practical-listen-address",
    "prompt": "TCP接続をループバック以外の特定のアドレスでも受けたい。postgresql.confで待受アドレスを指定するパラメータ名は何か。",
    "answer": "listen_addresses",
    "reading": "リッスン・アドレッシズ",
    "input": "listenaddresses",
    "hint": "半角英小文字で入力。",
    "explanation": "listen_addressesは待受IPを指定する。設定変更には再起動が必要で、クライアント認証設定も別途必要。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-connection.html"
    },
    "inputPattern": "□□□□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-practical-hba-first",
    "prompt": "pg_hba.confに接続条件が同じ2行が並び、先頭行の認証方法でパスワードが誤っている。2行目はtrustである。先頭行で認証に失敗した接続はどうなるか。「せいこう」「しっぱい」のどちらか。",
    "answer": "しっぱい",
    "reading": "しっぱい",
    "input": "しっぱい",
    "hint": null,
    "explanation": "最初に一致した行だけが認証に使われ、失敗しても後続行で再試行しない。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-pg-hba-conf.html"
    }
  },
  {
    "id": "oss-db-practical-reload-config",
    "prompt": "postgresql.confの再読込で反映できる設定を変えた。サーバーを止めずに反映したい。pg_ctlのサブコマンド（英小文字）は何か。",
    "answer": "reload",
    "reading": "リロード",
    "input": "reload",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_ctl reloadは設定ファイルを再読込する信号を送る。再起動が必要な設定は対象外。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    }
  },
  {
    "id": "oss-db-practical-session-setting",
    "prompt": "接続中のセッションで現在のwork_mem値を表示したい。SQLの空欄を埋めよ：□ work_mem;",
    "answer": "SHOW",
    "reading": "ショー",
    "input": "SHOW",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "SHOWで実行時設定パラメータの値を表示できる。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/sql-show.html"
    }
  },
  {
    "id": "oss-db-practical-config-catalog",
    "prompt": "複数の実行時設定の現在値と変更可能なコンテキストをSELECTで一覧取得したい。参照する標準ビューは何か。",
    "answer": "pg_settings",
    "reading": "ピージー・セッティングス",
    "input": "pgsettings",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_settingsにはsettingやcontextなどの列がある。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/view-pg-settings.html"
    },
    "inputPattern": "□□_□□□□□□□□"
  },
  {
    "id": "oss-db-practical-archive-restore",
    "prompt": "pg_dump -Fcで作成した論理バックアップを、既存の空データベースに復元する専用コマンドは何か。",
    "answer": "pg_restore",
    "reading": "ピージー・リストア",
    "input": "pgrestore",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_restoreはpg_dumpの非プレーン形式アーカイブから復元する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pgrestore.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-practical-globals-backup",
    "prompt": "クラスタのグローバルなロールやテーブルスペースの定義を保存するため、--globals-onlyオプションを利用したい。標準コマンド名は何か。",
    "answer": "pg_dumpall",
    "reading": "ピージー・ダンプオール",
    "input": "pgdumpall",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_dumpall --globals-onlyは個々のDBに属さないグローバルオブジェクトをダンプする。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pg-dumpall.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-practical-physical-base",
    "prompt": "稼働中のサーバーへレプリケーションプロトコルで接続し、データベースクラスタ全体の物理ベースバックアップを取得する専用コマンド名は何か。",
    "answer": "pg_basebackup",
    "reading": "ピージー・ベースバックアップ",
    "input": "pgbasebackup",
    "hint": "半角英小文字で入力。",
    "explanation": "pg_basebackupはクラスタ全体の物理バックアップを取得できる。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pgbasebackup.html"
    },
    "inputPattern": "□□_□□□□□□□□□□"
  },
  {
    "id": "oss-db-practical-restore-time",
    "prompt": "論理ダンプではなく物理ベースバックアップとアーカイブしたWALを使い、誤操作直前の指定時刻へ復元する方式の英字4文字の略称は何か。",
    "answer": "PITR",
    "reading": "ピーアイティーアール",
    "input": "PITR",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "PITR（Point-in-Time Recovery）はWALを指定時点まで適用する復旧。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html"
    }
  },
  {
    "id": "oss-db-practical-recovery-file",
    "prompt": "PostgreSQL 14。停止中のクラスタでアーカイブリカバリ用の設定を済ませた。起動時にアーカイブリカバリに入るため置く空ファイルの名前は何か。",
    "answer": "recovery.signal",
    "reading": "リカバリー・ドット・シグナル",
    "input": "recoverysignal",
    "hint": "半角英小文字で入力。",
    "explanation": "データディレクトリにrecovery.signalがあるとサーバーはアーカイブリカバリを開始する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html",
      "version": "14"
    },
    "inputPattern": "□□□□□□□□.□□□□□□"
  },
  {
    "id": "oss-db-practical-copy-client",
    "prompt": "サーバー側ではなくpsqlを実行するクライアントPCのCSVファイルからテーブルに読み込みたい。psqlのメタコマンド名は何か。",
    "answer": "\\copy",
    "reading": "バックスラッシュ・コピー",
    "input": "copy",
    "hint": "半角英小文字で入力。",
    "explanation": "\\copyはクライアント側のファイルにアクセスし、サーバーとはCOPYのストリームでやり取りする。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□□□□"
  },
  {
    "id": "oss-db-practical-start-backup-14",
    "prompt": "PostgreSQL 14。非排他的な低レベルバックアップを開始するSQL関数名を答えよ。括弧は不要。第3引数exclusiveにfalseを指定する版を想定。",
    "answer": "pg_start_backup",
    "reading": "ピージー・スタート・バックアップ",
    "input": "pgstartbackup",
    "hint": "半角英小文字で入力。",
    "explanation": "14のpg_start_backupは第3引数で非排他的バックアップを指定できる。15から関数名はpg_backup_startに変わる。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/functions-admin.html",
      "version": "14"
    },
    "inputPattern": "□□_□□□□□_□□□□□□"
  },
  {
    "id": "oss-db-practical-grant-read",
    "prompt": "appロールにtテーブルの参照だけを許可する。空欄を埋めよ：GRANT □ ON TABLE t TO app;",
    "answer": "SELECT",
    "reading": "セレクト",
    "input": "SELECT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "SELECT権限が読み取りを許可する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-grant.html"
    }
  },
  {
    "id": "oss-db-practical-remove-grant",
    "prompt": "appへのt表のSELECT権限を取り消すSQLを完成させよ：□ SELECT ON TABLE t FROM app;",
    "answer": "REVOKE",
    "reading": "リボーク",
    "input": "REVOKE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "REVOKEは付与済み権限を取り消す。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-revoke.html"
    }
  },
  {
    "id": "oss-db-practical-logins",
    "prompt": "既存のgroup_roleを接続用ロールとしても利用するため、ログイン属性を与えたい。空欄を埋めよ：ALTER ROLE group_role □;",
    "answer": "LOGIN",
    "reading": "ログイン",
    "input": "LOGIN",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "LOGINはロールに接続を開始する能力を付与する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-alterrole.html"
    }
  },
  {
    "id": "oss-db-practical-stats-maintain",
    "prompt": "大量データ投入後、テーブルのデータ分布が変わったため、プランナ用の統計情報を明示的に収集したい。統計情報収集専用SQLコマンドの名前は何か。",
    "answer": "ANALYZE",
    "reading": "アナライズ",
    "input": "ANALYZE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "ANALYZEはプランナが実行計画を選ぶ際に使う統計を収集する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-analyze.html"
    }
  },
  {
    "id": "oss-db-practical-compact-table",
    "prompt": "大量削除後、テーブル全体を書き直して未使用領域を縮め、OSにディスク領域を返したい。VACUUM系のSQLコマンド名とオプション（2語）は何か。",
    "answer": "VACUUM FULL",
    "reading": "バキューム・フル",
    "input": "VACUUMFULL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "通常のVACUUMは領域を再利用可能にするのが主で、VACUUM FULLはテーブルを書き換え縮小し、排他ロックが必要。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-vacuum.html"
    },
    "inputPattern": "□□□□□□ □□□□"
  },
  {
    "id": "oss-db-practical-catalog-info",
    "prompt": "標準SQLで定められた表や列等の情報を提供するスキーマを使い、tablesビューを参照したい。スキーマ名は何か。",
    "answer": "information_schema",
    "reading": "インフォメーション・スキーマ",
    "input": "informationschema",
    "hint": "半角英小文字で入力。",
    "explanation": "information_schemaはSQL標準で定義する情報スキーマ。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/information-schema.html"
    },
    "inputPattern": "□□□□□□□□□□□_□□□□□□"
  },
  {
    "id": "oss-db-practical-autovacuum-on",
    "prompt": "自動バキュームを有効にする真偽値の設定パラメータ名は何か。通常はonで運用される。",
    "answer": "autovacuum",
    "reading": "オートバキューム",
    "input": "autovacuum",
    "hint": "半角英小文字で入力。",
    "explanation": "autovacuumはVACUUMやANALYZEを自動的に実行する仕組み。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/runtime-config-autovacuum.html"
    }
  },
  {
    "id": "oss-db-practical-join-count",
    "prompt": "PostgreSQL 14。Aのidは1,2、Bのidは1,1,2,3の4行。SELECT count(*) FROM a JOIN b USING(id); の結果は何か。",
    "answer": "3",
    "reading": "さん",
    "input": "3",
    "hint": null,
    "explanation": "Aの1はBの2行、Aの2はBの1行に結合され、合計3行。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-left-join-count",
    "prompt": "PostgreSQL 14。Aのidは1,2,3、Bのidは1,3。SELECT count(*) FROM a LEFT JOIN b USING(id); の結果は何か。",
    "answer": "3",
    "reading": "さん",
    "input": "3",
    "hint": null,
    "explanation": "LEFT JOINはBに一致しないAの2もNULL補完された一行として残す。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-not-in-null",
    "prompt": "PostgreSQL 14。Aにはid=1,2の2行、Bにはid=1,NULLの2行がある。SELECT count(*) FROM a WHERE id NOT IN (SELECT id FROM b); の結果は何か。",
    "answer": "0",
    "reading": "ゼロ",
    "input": "0",
    "hint": null,
    "explanation": "1は一致するのでfalse、2はNULLとの比較でunknownになり、WHEREでは両方とも除外される。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-subquery.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-not-exists-null",
    "prompt": "PostgreSQL 14。Aにはid=1,2、Bにはid=2,NULLがある。SELECT count(*) FROM a WHERE NOT EXISTS (SELECT 1 FROM b WHERE b.id=a.id); の結果は何か。",
    "answer": "1",
    "reading": "いち",
    "input": "1",
    "hint": null,
    "explanation": "id=1はbに一致する行がなく残る。id=2は一致するため除外。NULLは等値条件に一致しない。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-subquery.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-order-offset",
    "prompt": "PostgreSQL 14。tのnは1,4,7,9。SELECT n FROM t ORDER BY n DESC LIMIT 1 OFFSET 2; の結果は何か。",
    "answer": "4",
    "reading": "よん",
    "input": "4",
    "hint": null,
    "explanation": "降順に9,7,4,1と並べ、先頭2行を飛ばして取得するので4。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-limit.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-having-groups",
    "prompt": "PostgreSQL 14。tのgにA,A,B,C,Cの5行がある。SELECT count(*) FROM (SELECT g FROM t GROUP BY g HAVING count(*)>=2) s; の結果は何か。",
    "answer": "2",
    "reading": "に",
    "input": "2",
    "hint": null,
    "explanation": "AとCの2グループが条件を満たす。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-distinct-null",
    "prompt": "PostgreSQL 14。tのnに2,2,7,NULL,NULLがある。SELECT count(*) FROM (SELECT DISTINCT n FROM t) s; の結果は何か。",
    "answer": "3",
    "reading": "さん",
    "input": "3",
    "hint": null,
    "explanation": "DISTINCTは重複するNULLも一つにまとめる。2,7,NULLの3行がサブクエリの結果。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-select-lists.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-numeric-round",
    "prompt": "PostgreSQL 14。小数12.7を整数の位で丸める列型を調べたい。SELECT CAST(12.7 AS numeric(3,0)); の結果は何か。数字のみ。",
    "answer": "13",
    "reading": "じゅうさん",
    "input": "13",
    "hint": null,
    "explanation": "numeric(3,0)は小数部0桁に丸めて格納する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-unique-null-pg14",
    "prompt": "PostgreSQL 14。tのn列はUNIQUEだがNOT NULLではない。空表にINSERT INTO t VALUES (NULL),(NULL); を実行後、SELECT count(*) FROM t; は何を返すか。",
    "answer": "2",
    "reading": "に",
    "input": "2",
    "hint": null,
    "explanation": "PostgreSQL 14ではUNIQUE制約はNULLを互いに異なるものとして扱い、2行とも登録できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-crud-update",
    "prompt": "PostgreSQL 14。tにid=1,n=7とid=2,n=3の2行がある。UPDATE t SET n=n+3 WHERE id=1; を実行した。SELECT n FROM t WHERE id=1; は何を返すか。",
    "answer": "10",
    "reading": "じゅう",
    "input": "10",
    "hint": null,
    "explanation": "UPDATEはWHERE条件を満たす行を更新するためid=1の値は10。id=2は変化しない。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-update.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-crud-delete",
    "prompt": "PostgreSQL 14。tのnに1,3,5,7の4行がある。DELETE FROM t WHERE n>=3; を実行した後、SELECT count(*) FROM t; は何を返すか。",
    "answer": "1",
    "reading": "いち",
    "input": "1",
    "hint": null,
    "explanation": "条件を満たす3,5,7が消えるので1だけが残る。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-delete.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-index-lookup",
    "prompt": "顧客表の住所検索が多く、大量の行から特定の住所を効率よく探すため、テーブルとは別に検索用のデータ構造を追加する。データベースオブジェクトの名称をカタカナで答えよ。",
    "answer": "インデックス",
    "reading": "インデックス",
    "input": "インデックス",
    "hint": null,
    "explanation": "インデックスは表の検索を効率化しうる。更新時の管理コストや格納領域も必要。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/indexes-intro.html"
    }
  },
  {
    "id": "oss-db-practical-physical-view",
    "prompt": "集計が重いので、検索結果をDBに物理保存し、必要時にREFRESHで更新するオブジェクトを使う。名称をカタカナで答えよ。",
    "answer": "マテリアライズドビュー",
    "reading": "マテリアライズドビュー",
    "input": "マテリアライズドビュー",
    "hint": null,
    "explanation": "マテリアライズドビューは問い合わせ結果を保存し、REFRESH MATERIALIZED VIEWで再作成できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/rules-materializedviews.html"
    }
  },
  {
    "id": "oss-db-practical-sequence-next",
    "prompt": "PostgreSQL 14。START WITH 10 INCREMENT BY 1で新規作成したシーケンスsに、他のセッションからアクセスしない。nextval('s')を2回呼んだとき、2回目の値は何か。",
    "answer": "11",
    "reading": "じゅういち",
    "input": "11",
    "hint": null,
    "explanation": "初回nextvalは10を返し、次は増分1により11を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-sequence.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-partition-route",
    "prompt": "PostgreSQL 14。整数列nに対し、範囲パーティションp1=[0,10)、p2=[10,20)を用意して、親表へn=10の行を挿入した。どちらに格納されるか。パーティション名の数字だけ答えよ。",
    "answer": "2",
    "reading": "に",
    "input": "2",
    "hint": null,
    "explanation": "範囲の上限は排他的で下限は包含されるので、10はp2に格納される。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-partitioning.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-logical-replica",
    "prompt": "物理ファイル全体ではなくpublicationとsubscriptionで変更を特定の表単位に配信したい。何レプリケーションか。カタカナで答えよ。",
    "answer": "ロジカル",
    "reading": "ロジカル",
    "input": "ロジカル",
    "hint": null,
    "explanation": "ロジカルレプリケーションではpublicationを通じ表を選択して変更を配信できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/logical-replication.html"
    }
  },
  {
    "id": "oss-db-practical-count-not-null",
    "prompt": "PostgreSQL 14。tのnにNULL,4,NULL,5が入っている。SELECT count(n) FROM t; の結果は何か。",
    "answer": "2",
    "reading": "に",
    "input": "2",
    "hint": null,
    "explanation": "count(列)はNULLでない値の数を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-substring-result",
    "prompt": "PostgreSQL 14。SELECT substring('ABCDE' FROM 2 FOR 3); の結果を大文字の英字で答えよ。",
    "answer": "BCD",
    "reading": "ビーシーディー",
    "input": "BCD",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "文字列の2文字目から3文字なのでBCD。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-rr-first-query",
    "prompt": "PostgreSQL 14。残数が7の行がある。AがBEGIN ISOLATION LEVEL REPEATABLE READを実行（まだ検索や更新はしない）。Bがその行を9に更新してCOMMIT。Bのコミット完了後にAが初めてSELECTする。残数は何か。",
    "answer": "9",
    "reading": "きゅう",
    "input": "9",
    "hint": null,
    "explanation": "Repeatable Readのスナップショットは最初のトランザクション制御以外の文から決まる。BのコミットはAの初回検索より前なので9が見える。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html",
      "version": "14"
    }
  },
  {
    "id": "oss-db-practical-rr-second-query",
    "prompt": "PostgreSQL 14。残数7の行をAがREPEATABLE READのトランザクションでSELECTした。その後Bが残数を9に更新してCOMMIT。Bのコミット後、Aは同じトランザクション内で再度SELECTした。残数は何か。",
    "answer": "7",
    "reading": "なな",
    "input": "7",
    "hint": null,
    "explanation": "Aのスナップショットは最初のSELECT時に確定する。その後BがコミットしてもAは7を見る。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html",
      "version": "14"
    }
  }
];

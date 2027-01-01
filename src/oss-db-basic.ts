import type { OssDbSource, Question } from './types.js';

export const ossDbBasicQuestions: readonly Question<OssDbSource>[] = [
  {
    "id": "oss-db-basic-license",
    "prompt": "PostgreSQL本体のソフトウェアライセンスの正式な英語名は？",
    "answer": "PostgreSQL License",
    "reading": "ポストグレスキューエルライセンス",
    "input": "PostgreSQLLicense",
    "hint": "英字の大文字・小文字の区別に注意。先頭は大文字。",
    "explanation": "改変・再配布などを許す寛容なライセンスで、著作権表示などの条件がある。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/about/licence/"
    },
    "inputPattern": "□□□□□□□□□□ □□□□□□□"
  },
  {
    "id": "oss-db-basic-major-version",
    "prompt": "PostgreSQL 14.5の14に当たるバージョン区分を、カタカナ4文字で答えよ。",
    "answer": "メジャー",
    "reading": "めじゃー",
    "input": "メジャー",
    "hint": "カタカナで入力。",
    "explanation": "機能追加や互換性の変更を伴うリリースの区分である。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-basic-minor-version",
    "prompt": "PostgreSQL 14.5の5に当たるバージョン区分を、カタカナ4文字で答えよ。",
    "answer": "マイナー",
    "reading": "まいなー",
    "input": "マイナー",
    "hint": "カタカナで入力。",
    "explanation": "バグ修正やセキュリティ修正を主目的とするリリースの区分である。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-basic-bug-report",
    "prompt": "OSS開発で、再現手順や使用バージョンを開発者に伝えて不具合の修正を促す行為は？ 「バグ○○」の○○を漢字の読みで。",
    "answer": "報告",
    "reading": "ほうこく",
    "input": "ほうこく",
    "hint": "ひらがなで入力。",
    "explanation": "再現可能な手順や環境の情報により、開発者が問題を調査しやすくなる。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/submitbug/"
    }
  },
  {
    "id": "oss-db-basic-community",
    "prompt": "PostgreSQLの利用者や開発者が情報共有、開発協力をする集団をカタカナで何という？",
    "answer": "コミュニティ",
    "reading": "こみゅにてぃ",
    "input": "コミュニティ",
    "hint": "カタカナで入力。",
    "explanation": "開発への参加、文書改善やメーリングリストでの情報交換などが行われる。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/community/"
    }
  },
  {
    "id": "oss-db-basic-support-policy",
    "prompt": "PostgreSQL公式プロジェクトでは通常、各メジャーバージョンを何年間サポートする？ 半角数字で。",
    "input": "5",
    "answer": "5",
    "reading": "ご",
    "hint": "半角数字で入力。",
    "explanation": "サポート期間中はバグやセキュリティの修正リリースが提供される。",
    "source": {
      "kind": "original",
      "topic": "S1.1",
      "url": "https://www.postgresql.org/support/versioning/"
    }
  },
  {
    "id": "oss-db-basic-dbms",
    "prompt": "データの保存、検索、更新やアクセス制御を担うデータベース管理システムの英略語は？",
    "answer": "DBMS",
    "reading": "ディービーエムエス",
    "input": "DBMS",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Database Management System の略称。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://www.postgresql.org/docs/14/tutorial-concepts.html"
    }
  },
  {
    "id": "oss-db-basic-relation",
    "prompt": "リレーショナルモデルにおける、属性の組を持つタプルの集合は？ 英語で relation に対応する日本語カタカナ用語を答えよ。",
    "answer": "リレーション",
    "reading": "りれーしょん",
    "input": "リレーション",
    "hint": "カタカナで入力。",
    "explanation": "通常、SQLでは表に対応して扱われる。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://www.postgresql.org/docs/14/tutorial-concepts.html"
    }
  },
  {
    "id": "oss-db-basic-ddl",
    "prompt": "SQLの分類で、CREATE TABLEのようにデータ構造を定義する命令の英略語は？",
    "answer": "DDL",
    "reading": "ディーディーエル",
    "input": "DDL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Data Definition Language。表や制約などの定義を操作する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/outline/silver"
    }
  },
  {
    "id": "oss-db-basic-dml",
    "prompt": "SQLの分類で、INSERT、UPDATE、DELETEによる行の操作を行う命令の英略語は？",
    "answer": "DML",
    "reading": "ディーエムエル",
    "input": "DML",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Data Manipulation Language。表のデータを操作する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/outline/silver"
    }
  },
  {
    "id": "oss-db-basic-dcl",
    "prompt": "SQLの分類で、GRANTやREVOKEを含む権限制御命令の英略語は？",
    "answer": "DCL",
    "reading": "ディーシーエル",
    "input": "DCL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Data Control Language。データへのアクセス権を制御する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://oss-db.jp/outline/silver"
    }
  },
  {
    "id": "oss-db-basic-normalization",
    "prompt": "関数従属性などを考慮して表を分解し、冗長性や更新時の不整合を減らす設計手法は？ 漢字3字の読みで答えよ。",
    "answer": "正規化",
    "reading": "せいきか",
    "input": "せいきか",
    "hint": "ひらがなで入力。",
    "explanation": "関係を適切に整理し、更新・挿入・削除の異常を抑える。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description"
    }
  },
  {
    "id": "oss-db-basic-first-normal-form",
    "prompt": "表に繰り返し項目や複数の値を持つ項目を置かず、各属性値を単一値として扱う正規形は第何正規形？ 数字で。",
    "input": "1",
    "answer": "1",
    "reading": "いち",
    "hint": "半角数字で入力。",
    "explanation": "第1正規形では繰り返しグループを排除し、一つの属性値として扱う。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description"
    }
  },
  {
    "id": "oss-db-basic-second-normal-form",
    "prompt": "第1正規形を満たし、非キー属性が候補キーの一部分だけに従属する部分関数従属をなくした正規形は第何正規形？ 数字で。",
    "input": "2",
    "answer": "2",
    "reading": "に",
    "hint": "半角数字で入力。",
    "explanation": "第2正規形は非キー属性の候補キーへの完全な関数従属を要求する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description"
    }
  },
  {
    "id": "oss-db-basic-third-normal-form",
    "prompt": "第2正規形を満たし、非キー属性に関する候補キーからの推移的関数従属を排除した正規形は第何正規形？ 数字で。",
    "input": "3",
    "answer": "3",
    "reading": "さん",
    "hint": "半角数字で入力。",
    "explanation": "第3正規形は典型的には非キー属性から別の非キー属性への推移的な従属を排除する。",
    "source": {
      "kind": "original",
      "topic": "S1.2",
      "url": "https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description"
    }
  },
  {
    "id": "oss-db-basic-initdb",
    "prompt": "PostgreSQLで新しいデータベースクラスタを初期化するコマンドは？",
    "answer": "initdb",
    "reading": "イニットディービー",
    "input": "initdb",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データディレクトリを初期化し、システムカタログや初期データベースを作成する。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/app-initdb.html"
    }
  },
  {
    "id": "oss-db-basic-pgdata",
    "prompt": "PostgreSQLのデータディレクトリを指定する代表的な環境変数は？",
    "answer": "PGDATA",
    "reading": "ピージーデータ",
    "input": "PGDATA",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "サーバや管理ツールが参照するデータディレクトリの場所を指定できる。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/storage-file-layout.html"
    }
  },
  {
    "id": "oss-db-basic-template0",
    "prompt": "新規クラスタの初期状態を保ち、template1へ追加されたユーザ定義オブジェクトを含まないテンプレートの名前は？",
    "answer": "template0",
    "reading": "テンプレートゼロ",
    "input": "template0",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "template0は初期状態のデータベースを複製するために使う。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/manage-ag-templatedbs.html"
    }
  },
  {
    "id": "oss-db-basic-template1",
    "prompt": "CREATE DATABASEでTEMPLATEを省略したとき、通常コピー元となるデータベースの名前は？",
    "answer": "template1",
    "reading": "テンプレートワン",
    "input": "template1",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "新しいデータベースの既定テンプレートである。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/manage-ag-templatedbs.html"
    }
  },
  {
    "id": "oss-db-basic-cluster",
    "prompt": "PostgreSQLで一つのサーバインスタンスが管理するデータベースの集合を、データベース○○と呼ぶ。○○は？",
    "answer": "クラスタ",
    "reading": "くらすた",
    "input": "クラスタ",
    "hint": "カタカナで入力。",
    "explanation": "同じデータディレクトリを使う複数データベースを含む。",
    "source": {
      "kind": "original",
      "topic": "S2.1",
      "url": "https://www.postgresql.org/docs/14/creating-cluster.html"
    }
  },
  {
    "id": "oss-db-basic-pg-ctl",
    "prompt": "PostgreSQLのサーバプロセスを起動・停止・再起動する専用コマンドは？",
    "answer": "pg_ctl",
    "reading": "ピージーコントロール",
    "input": "pgctl",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "postgresプロセスの起動停止や状態表示を支援する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    },
    "inputPattern": "□□_□□□"
  },
  {
    "id": "oss-db-basic-createuser",
    "prompt": "SQLではなくOSのコマンドで、PostgreSQLのロールを作成する付属ツールは？",
    "answer": "createuser",
    "reading": "クリエイトユーザー",
    "input": "createuser",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "CREATE ROLE相当の操作を実行する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-createuser.html"
    }
  },
  {
    "id": "oss-db-basic-dropuser",
    "prompt": "OSのコマンドからPostgreSQLのロールを削除する付属ツールは？",
    "answer": "dropuser",
    "reading": "ドロップユーザー",
    "input": "dropuser",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "DROP ROLE相当の操作を行う。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-dropuser.html"
    }
  },
  {
    "id": "oss-db-basic-createdb",
    "prompt": "OSのコマンドから新しいPostgreSQLデータベースを作成する付属ツールは？",
    "answer": "createdb",
    "reading": "クリエイトディービー",
    "input": "createdb",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "CREATE DATABASEに対応する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-createdb.html"
    }
  },
  {
    "id": "oss-db-basic-dropdb",
    "prompt": "OSのコマンドからPostgreSQLデータベースを削除する付属ツールは？",
    "answer": "dropdb",
    "reading": "ドロップディービー",
    "input": "dropdb",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "DROP DATABASEに対応する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-dropdb.html"
    }
  },
  {
    "id": "oss-db-basic-psql",
    "prompt": "SQLを対話的に入力・実行するPostgreSQL付属の端末クライアントは？",
    "answer": "psql",
    "reading": "ピーエスキューエル",
    "input": "psql",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "SQLの実行やメタコマンドによる情報表示に使える。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    }
  },
  {
    "id": "oss-db-basic-pg-config",
    "prompt": "PostgreSQLのインストール先やビルド時の設定情報を出力するコマンドは？",
    "answer": "pg_config",
    "reading": "ピージーコンフィグ",
    "input": "pgconfig",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "ヘッダファイルやライブラリの格納場所などを調べられる。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pgconfig.html"
    },
    "inputPattern": "□□_□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-controldata",
    "prompt": "クラスタの制御情報（チェックポイント情報など）を表示するコマンドは？",
    "answer": "pg_controldata",
    "reading": "ピージーコントロールデータ",
    "input": "pgcontroldata",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データディレクトリのpg_controlの情報を読み出す。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pgcontroldata.html"
    },
    "inputPattern": "□□_□□□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-isready",
    "prompt": "サーバが接続を受け付けられる状態かを終了コードで確認するPostgreSQLコマンドは？",
    "answer": "pg_isready",
    "reading": "ピージーイズレディー",
    "input": "pgisready",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "接続を受け付けるか、拒否するか、応答がないか等を調べる。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pg-isready.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-resetwal",
    "prompt": "通常の復旧が不能な場合の最終手段としてWALと制御情報をリセットするPostgreSQL付属コマンドは？",
    "answer": "pg_resetwal",
    "reading": "ピージーリセットウォル",
    "input": "pgresetwal",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データ不整合の危険があるため、正常な復旧ができない場合の最終手段である。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-pgresetwal.html"
    },
    "inputPattern": "□□_□□□□□□□□"
  },
  {
    "id": "oss-db-basic-meta-list",
    "prompt": "psqlでデータベース一覧を出すメタコマンドの短縮形は？",
    "answer": "\\l",
    "reading": "バックスラッシュエル",
    "input": "l",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "\\listの短縮形でデータベース一覧を表示する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□"
  },
  {
    "id": "oss-db-basic-meta-describe",
    "prompt": "psqlで指定した表の定義を表示する基本メタコマンド（例：___ users）の空欄は？",
    "answer": "\\d",
    "reading": "バックスラッシュディー",
    "input": "d",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "表名などを指定すると、列や関連情報を確認できる。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□"
  },
  {
    "id": "oss-db-basic-meta-quit",
    "prompt": "psqlを終了するメタコマンドの短縮形は？",
    "answer": "\\q",
    "reading": "バックスラッシュキュー",
    "input": "q",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "対話セッションを終了する。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□"
  },
  {
    "id": "oss-db-basic-meta-connect",
    "prompt": "psqlで別データベースへ接続し直すメタコマンドの短縮形は？",
    "answer": "\\c",
    "reading": "バックスラッシュシー",
    "input": "c",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "\\connectの短縮形である。",
    "source": {
      "kind": "original",
      "topic": "S2.2",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□"
  },
  {
    "id": "oss-db-basic-postgresql-conf",
    "prompt": "PostgreSQLの一般的な設定パラメータを記述する主要設定ファイル名は？",
    "answer": "postgresql.conf",
    "reading": "ポストグレスキューエルコンフ",
    "input": "postgresqlconf",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "接続、ログやメモリなどの設定を記述する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/config-setting.html"
    },
    "inputPattern": "□□□□□□□□□□.□□□□"
  },
  {
    "id": "oss-db-basic-pg-hba-conf",
    "prompt": "接続元、データベース、ユーザと認証方式の規則を設定するファイル名は？",
    "answer": "pg_hba.conf",
    "reading": "ピージーエイチビーエーコンフ",
    "input": "pghbaconf",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "最初に一致した規則の認証方式が使われる。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-pg-hba-conf.html"
    },
    "inputPattern": "□□_□□□.□□□□"
  },
  {
    "id": "oss-db-basic-reload",
    "prompt": "サーバを停止せず設定ファイルの再読込を指示する pg_ctl のサブコマンドは？",
    "answer": "reload",
    "reading": "リロード",
    "input": "reload",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "再読込で適用できる設定を反映する。変更に再起動が必要な設定もある。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    }
  },
  {
    "id": "oss-db-basic-restart",
    "prompt": "pg_ctlで稼働中サーバの停止と起動をまとめて指示するサブコマンドは？",
    "answer": "restart",
    "reading": "リスタート",
    "input": "restart",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "サーバを停止して起動する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    }
  },
  {
    "id": "oss-db-basic-pg-settings",
    "prompt": "設定パラメータの値、説明、変更可能な時点などを参照できるシステムビュー名は？",
    "answer": "pg_settings",
    "reading": "ピージーセッティングス",
    "input": "pgsettings",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "設定の確認などに利用できる。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/view-pg-settings.html"
    },
    "inputPattern": "□□_□□□□□□□□"
  },
  {
    "id": "oss-db-basic-set",
    "prompt": "現在のセッションで変更可能な設定を指定するSQL：___ work_mem = '32MB'; 空欄は？",
    "answer": "SET",
    "reading": "セット",
    "input": "SET",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "パラメータの値を現在のセッションで設定する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/sql-set.html"
    }
  },
  {
    "id": "oss-db-basic-show",
    "prompt": "パラメータの現在値を表示するSQL：___ work_mem; 空欄は？",
    "answer": "SHOW",
    "reading": "ショー",
    "input": "SHOW",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "現在有効なパラメータの値を表示する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/sql-show.html"
    }
  },
  {
    "id": "oss-db-basic-listen-addresses",
    "prompt": "PostgreSQLでTCP接続を待ち受けるアドレスを設定するパラメータ名は？",
    "answer": "listen_addresses",
    "reading": "リッスンアドレッシズ",
    "input": "listenaddresses",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "待受アドレスを定める。設定だけで認証や権限が許可されるわけではない。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-connection.html"
    },
    "inputPattern": "□□□□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-max-connections",
    "prompt": "PostgreSQLサーバの同時接続数の上限を設定するパラメータ名は？",
    "answer": "max_connections",
    "reading": "マックスコネクションズ",
    "input": "maxconnections",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "同時接続数の上限を指定する。予約接続枠などの設定も関連する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-connection.html"
    },
    "inputPattern": "□□□_□□□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-log-statement",
    "prompt": "実行したSQL文を種類別にログへ記録する設定（none, ddl, mod, all）の名前は？",
    "answer": "log_statement",
    "reading": "ログステートメント",
    "input": "logstatement",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "指定した種類のSQL文をログに記録する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-logging.html"
    },
    "inputPattern": "□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-server-port",
    "prompt": "PostgreSQLがTCP接続を待ち受けるポート番号を指定する設定名は？",
    "answer": "port",
    "reading": "ポート",
    "input": "port",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "通常の既定値は5432。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-connection.html"
    }
  },
  {
    "id": "oss-db-basic-statement-timeout",
    "prompt": "SQL文の実行時間に上限を設けるPostgreSQLの設定パラメータ名は？",
    "input": "statementtimeout",
    "answer": "statement_timeout",
    "reading": "ステートメントタイムアウト",
    "hint": "半角英小文字で入力。",
    "explanation": "設定時間を超えた文を中止する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-client.html"
    },
    "inputPattern": "□□□□□□□□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-search-path",
    "prompt": "スキーマ名を省略した場合にオブジェクトを探す検索順を指定する設定名は？",
    "input": "searchpath",
    "answer": "search_path",
    "reading": "サーチパス",
    "hint": "半角英小文字で入力。",
    "explanation": "非修飾名を解決するためのスキーマ検索順を指定する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/runtime-config-client.html"
    },
    "inputPattern": "□□□□□□_□□□□"
  },
  {
    "id": "oss-db-basic-auth-trust",
    "prompt": "pg_hba.confでパスワード等の本人確認をせず接続を許可する認証方式名は？",
    "input": "trust",
    "answer": "trust",
    "reading": "トラスト",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "接続可能な相手を無条件に信頼するため、利用範囲に注意を要する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-trust.html"
    }
  },
  {
    "id": "oss-db-basic-auth-peer",
    "prompt": "pg_hba.confでローカル接続におけるOSのユーザ名を用いて本人確認を行う認証方式名は？",
    "input": "peer",
    "answer": "peer",
    "reading": "ピア",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "OSから取得したユーザ名で本人確認する。ユーザマップによる対応付けも可能。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-peer.html"
    }
  },
  {
    "id": "oss-db-basic-auth-scram",
    "prompt": "PostgreSQL 14のパスワード認証で、SCRAMのSHA-256方式を指定するpg_hba.confのmethod名は？ 小文字。",
    "input": "scramsha256",
    "answer": "scram-sha-256",
    "reading": "スクラムシャーにごろく",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "SCRAMによるチャレンジレスポンス認証を使う。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-password.html",
      "version": "14"
    },
    "inputPattern": "□□□□□-□□□-□□□"
  },
  {
    "id": "oss-db-basic-auth-reject",
    "prompt": "pg_hba.confで規則に合う接続を明示的に拒否するmethod名は？",
    "input": "reject",
    "answer": "reject",
    "reading": "リジェクト",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "該当する接続要求を無条件に拒否する。",
    "source": {
      "kind": "original",
      "topic": "S2.3",
      "url": "https://www.postgresql.org/docs/14/auth-pg-hba-conf.html"
    }
  },
  {
    "id": "oss-db-basic-pg-dump",
    "prompt": "単一データベースを論理バックアップするPostgreSQL付属ツールは？",
    "answer": "pg_dump",
    "reading": "ピージーダンプ",
    "input": "pgdump",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "SQLテキストやアーカイブなどを出力できる。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pgdump.html"
    },
    "inputPattern": "□□_□□□□"
  },
  {
    "id": "oss-db-basic-pg-dumpall",
    "prompt": "全データベースとロール等のグローバルオブジェクトをSQL形式で出力するコマンドは？",
    "answer": "pg_dumpall",
    "reading": "ピージーダンプオール",
    "input": "pgdumpall",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "クラスタ全体の論理バックアップに使う。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pg-dumpall.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-restore",
    "prompt": "pg_dumpが生成した非プレーンテキスト形式のアーカイブから復元するコマンドは？",
    "answer": "pg_restore",
    "reading": "ピージーレストア",
    "input": "pgrestore",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "カスタム、ディレクトリ、tarなどの形式に対応する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pgrestore.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-basebackup",
    "prompt": "稼働中のPostgreSQLクラスタの物理的なベースバックアップを取得する付属コマンドは？",
    "answer": "pg_basebackup",
    "reading": "ピージーベースバックアップ",
    "input": "pgbasebackup",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "クラスタ全体の物理バックアップを取得する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-pgbasebackup.html"
    },
    "inputPattern": "□□_□□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-start-backup",
    "prompt": "PostgreSQL 14で低レベルのオンラインバックアップを開始するSQL関数名は？ 括弧は不要。",
    "answer": "pg_start_backup",
    "reading": "ピージースタートバックアップ",
    "input": "pgstartbackup",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "14ではこの関数名を使う。15でpg_backup_startへ変更された。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/functions-admin.html",
      "version": "14"
    },
    "inputPattern": "□□_□□□□□_□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-stop-backup",
    "prompt": "PostgreSQL 14で低レベルのオンラインバックアップを終了するSQL関数名は？ 括弧は不要。",
    "answer": "pg_stop_backup",
    "reading": "ピージーストップバックアップ",
    "input": "pgstopbackup",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "14ではこの関数名を使う。15でpg_backup_stopへ変更された。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/functions-admin.html",
      "version": "14"
    },
    "inputPattern": "□□_□□□□_□□□□□□"
  },
  {
    "id": "oss-db-basic-backup-label",
    "prompt": "低レベル物理バックアップの開始情報を記録し、復元時にも使うバックアップラベルのファイル名は？",
    "answer": "backup_label",
    "reading": "バックアップラベル",
    "input": "backuplabel",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "バックアップ開始のWAL位置など、復元に必要な情報を記録する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html"
    },
    "inputPattern": "□□□□□□_□□□□□"
  },
  {
    "id": "oss-db-basic-tablespace-map",
    "prompt": "物理バックアップにおいてテーブルスペースのパス情報を記録するマップファイル名は？",
    "answer": "tablespace_map",
    "reading": "テーブルスペースマップ",
    "input": "tablespacemap",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "テーブルスペースの対応情報を保存する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html"
    },
    "inputPattern": "□□□□□□□□□□_□□□"
  },
  {
    "id": "oss-db-basic-pitr",
    "prompt": "ベースバックアップとWALを利用し、過去の指定時点までデータベースを復旧する手法の英略語は？",
    "answer": "PITR",
    "reading": "ピーアイティーアール",
    "input": "PITR",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Point-in-Time Recovery。適切なWALの保存が必要。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html"
    }
  },
  {
    "id": "oss-db-basic-wal",
    "prompt": "データファイルへ変更を書き込む前に、その変更記録を永続化する先行書き込みログの英略語は？",
    "answer": "WAL",
    "reading": "ウォル",
    "input": "WAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "Write-Ahead Logging。クラッシュからの復旧にも利用される。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/wal-intro.html"
    }
  },
  {
    "id": "oss-db-basic-recovery-signal",
    "prompt": "PostgreSQL 14でアーカイブリカバリを開始するためデータディレクトリに置くシグナルファイル名は？",
    "answer": "recovery.signal",
    "reading": "リカバリーシグナル",
    "input": "recoverysignal",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "起動時に存在するとアーカイブリカバリに入る。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/continuous-archiving.html",
      "version": "14"
    },
    "inputPattern": "□□□□□□□□.□□□□□□"
  },
  {
    "id": "oss-db-basic-copy",
    "prompt": "サーバ側のファイルから表へデータを一括取り込みするSQL：___ t FROM '/tmp/t.csv' CSV; 空欄は？",
    "answer": "COPY",
    "reading": "コピー",
    "input": "COPY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定したファイルから表へデータを取り込む。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/sql-copy.html"
    }
  },
  {
    "id": "oss-db-basic-meta-copy",
    "prompt": "psqlを実行するPC側のファイルを読み書きするCOPY相当のメタコマンドは？",
    "answer": "\\copy",
    "reading": "バックスラッシュコピー",
    "input": "copy",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "クライアント側でファイルを読み書きしてサーバへ転送する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/app-psql.html"
    },
    "inputPattern": "\\□□□□"
  },
  {
    "id": "oss-db-basic-archive-mode",
    "prompt": "WALアーカイブ機能の有効化を制御する設定パラメータ（off/on/always）は？",
    "answer": "archive_mode",
    "reading": "アーカイブモード",
    "input": "archivemode",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "WALセグメントのアーカイブを制御する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/runtime-config-wal.html"
    },
    "inputPattern": "□□□□□□□_□□□□"
  },
  {
    "id": "oss-db-basic-restore-command",
    "prompt": "アーカイブ領域から必要なWALファイルを取得するシェルコマンドを指定する設定名は？",
    "answer": "restore_command",
    "reading": "レストアコマンド",
    "input": "restorecommand",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "アーカイブリカバリでWALの取り出し方を指定する。",
    "source": {
      "kind": "original",
      "topic": "S2.4",
      "url": "https://www.postgresql.org/docs/14/runtime-config-wal.html"
    },
    "inputPattern": "□□□□□□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-pg-ctl-start",
    "prompt": "pg_ctl ___ -D /path/to/data でサーバを起動する。空欄のサブコマンドは？",
    "answer": "start",
    "reading": "スタート",
    "input": "start",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "指定したデータディレクトリのサーバを起動する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    }
  },
  {
    "id": "oss-db-basic-pg-ctl-stop",
    "prompt": "pg_ctl ___ -D /path/to/data でサーバを停止する。空欄は？",
    "answer": "stop",
    "reading": "ストップ",
    "input": "stop",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "サーバを停止する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/app-pg-ctl.html"
    }
  },
  {
    "id": "oss-db-basic-create-role",
    "prompt": "PostgreSQLでログイン可否を指定できるロールの基本作成構文：CREATE ___ analyst; 英字4文字の空欄は？",
    "answer": "ROLE",
    "reading": "ロール",
    "input": "ROLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "CREATE ROLEはロールを作成し、LOGIN等の属性を指定できる。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-createrole.html"
    }
  },
  {
    "id": "oss-db-basic-alter-role",
    "prompt": "ロールのLOGIN属性を変更する構文：___ ROLE analyst LOGIN; 空欄は？",
    "answer": "ALTER",
    "reading": "オルター",
    "input": "ALTER",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "既存ロールの属性を変更する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-alterrole.html"
    }
  },
  {
    "id": "oss-db-basic-drop-role",
    "prompt": "不要となったロールを削除するSQL：___ ROLE analyst; 空欄は？",
    "answer": "DROP",
    "reading": "ドロップ",
    "input": "DROP",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "依存関係がない場合にロールを削除する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-droprole.html"
    }
  },
  {
    "id": "oss-db-basic-vacuum",
    "prompt": "更新・削除で不要になった行バージョンの領域を再利用可能にする通常の保守SQLコマンドは？",
    "answer": "VACUUM",
    "reading": "バキューム",
    "input": "VACUUM",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "不要な行バージョンの後処理等を行う。通常は表のファイルを全面的に書き直さない。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-vacuum.html"
    }
  },
  {
    "id": "oss-db-basic-analyze",
    "prompt": "クエリプランナが使う表の統計情報を収集するSQLコマンドは？",
    "answer": "ANALYZE",
    "reading": "アナライズ",
    "input": "ANALYZE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "値の分布などの統計を集め、実行計画作成に利用する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-analyze.html"
    }
  },
  {
    "id": "oss-db-basic-vacuumdb",
    "prompt": "OSのコマンドからデータベースに対してVACUUMなどを実行する付属ツールは？",
    "answer": "vacuumdb",
    "reading": "バキュームディービー",
    "input": "vacuumdb",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データベースの保守処理をコマンドラインから実行する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/app-vacuumdb.html"
    }
  },
  {
    "id": "oss-db-basic-autovacuum",
    "prompt": "PostgreSQLでVACUUMやANALYZEを必要に応じて自動実行する仕組みの英語名は？",
    "answer": "autovacuum",
    "reading": "オートバキューム",
    "input": "autovacuum",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "更新状況を見て統計更新や不要な行バージョンの処理を行う。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/routine-vacuuming.html"
    }
  },
  {
    "id": "oss-db-basic-current-user",
    "prompt": "現在の権限チェックに使われるロール名を返すSQLキーワードは？（セッション開始時のロールを返すSESSION_USERではない）",
    "answer": "CURRENT_USER",
    "reading": "カレントユーザー",
    "input": "CURRENTUSER",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "現在有効な実行ロール名を返す。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/functions-info.html"
    },
    "inputPattern": "□□□□□□□_□□□□"
  },
  {
    "id": "oss-db-basic-version",
    "prompt": "PostgreSQLサーバのバージョン文字列を返す引数なし関数の名前は？ 括弧不要。",
    "answer": "version",
    "reading": "バージョン",
    "input": "version",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "サーバのバージョン等の情報を文字列として返す。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/functions-info.html"
    }
  },
  {
    "id": "oss-db-basic-information-schema",
    "prompt": "SQL標準に準拠したビュー群で、データベースのオブジェクト情報を参照できるスキーマ名は？",
    "answer": "information_schema",
    "reading": "インフォメーションスキーマ",
    "input": "informationschema",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "テーブル・列・制約などの情報を参照できる。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/information-schema.html"
    },
    "inputPattern": "□□□□□□□□□□□_□□□□□□"
  },
  {
    "id": "oss-db-basic-grant",
    "prompt": "表のSELECT権限を付与するSQL：___ SELECT ON t TO analyst; 空欄は？",
    "answer": "GRANT",
    "reading": "グラント",
    "input": "GRANT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "ロールへ権限を付与する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-grant.html"
    }
  },
  {
    "id": "oss-db-basic-revoke",
    "prompt": "表のSELECT権限を取り消すSQL：___ SELECT ON t FROM analyst; 空欄は？",
    "answer": "REVOKE",
    "reading": "リボーク",
    "input": "REVOKE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "付与済みの権限を取り消す。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-revoke.html"
    }
  },
  {
    "id": "oss-db-basic-pg-catalog",
    "prompt": "PostgreSQLのシステムカタログが主に置かれるスキーマ名は？",
    "answer": "pg_catalog",
    "reading": "ピージーカタログ",
    "input": "pgcatalog",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "システムのメタデータや組み込みオブジェクトなどを管理する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/catalogs.html"
    },
    "inputPattern": "□□_□□□□□□□"
  },
  {
    "id": "oss-db-basic-create-user",
    "prompt": "LOGIN属性付きのロールを作るCREATE ROLEの別名は？ CREATE ___ の空欄。",
    "input": "USER",
    "answer": "USER",
    "reading": "ユーザー",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "CREATE USERはCREATE ROLEの別名で、既定ではLOGINを指定する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-createuser.html"
    }
  },
  {
    "id": "oss-db-basic-drop-user",
    "prompt": "DROP ROLEのうちUSERキーワードを用いる別表記は？ DROP ___ analyst; の空欄。",
    "input": "USER",
    "answer": "USER",
    "reading": "ユーザー",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "DROP USERはDROP ROLEの別名である。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-dropuser.html"
    }
  },
  {
    "id": "oss-db-basic-alter-user",
    "prompt": "ALTER ROLEのうちUSERキーワードを用いる別表記は？ ALTER ___ analyst LOGIN; の空欄。",
    "input": "USER",
    "answer": "USER",
    "reading": "ユーザー",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "ALTER USERはALTER ROLEの別名で、ロールの属性を変更する。",
    "source": {
      "kind": "original",
      "topic": "S2.5",
      "url": "https://www.postgresql.org/docs/14/sql-alteruser.html"
    }
  },
  {
    "id": "oss-db-basic-select",
    "prompt": "表からデータを取得するSQL：___ id FROM t; 空欄は？",
    "answer": "SELECT",
    "reading": "セレクト",
    "input": "SELECT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "SELECTで取得する列や式を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-select.html"
    }
  },
  {
    "id": "oss-db-basic-insert",
    "prompt": "表へ新しい行を追加するSQL：___ INTO t(id) VALUES(1); 空欄は？",
    "answer": "INSERT",
    "reading": "インサート",
    "input": "INSERT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "INSERTは新しい行の挿入に使う。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-insert.html"
    }
  },
  {
    "id": "oss-db-basic-update",
    "prompt": "既存の行を更新するSQL：___ t SET name = 'A' WHERE id = 1; 空欄は？",
    "answer": "UPDATE",
    "reading": "アップデート",
    "input": "UPDATE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定した条件を満たす行の値を変更する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-update.html"
    }
  },
  {
    "id": "oss-db-basic-delete",
    "prompt": "行を削除するSQL：___ FROM t WHERE id = 1; 空欄は？",
    "answer": "DELETE",
    "reading": "デリート",
    "input": "DELETE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "WHEREで対象行を絞り込む。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-delete.html"
    }
  },
  {
    "id": "oss-db-basic-from",
    "prompt": "SELECT id ___ t; のように取得元の表を指定する句は？",
    "answer": "FROM",
    "reading": "フロム",
    "input": "FROM",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "検索対象の表や副問い合わせを指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-select.html"
    }
  },
  {
    "id": "oss-db-basic-join",
    "prompt": "SELECT * FROM a INNER ___ b ON a.id = b.id; 空欄は？",
    "answer": "JOIN",
    "reading": "ジョイン",
    "input": "JOIN",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "複数の表を条件に従って結合する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html"
    }
  },
  {
    "id": "oss-db-basic-where",
    "prompt": "SELECT * FROM t ___ id = 3; の空欄に入る、行を条件で絞り込む句は？",
    "answer": "WHERE",
    "reading": "ウェア",
    "input": "WHERE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "真となる行のみを残す。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-select.html"
    }
  },
  {
    "id": "oss-db-basic-into",
    "prompt": "INSERT ___ t(id) VALUES(3); 空欄は？",
    "answer": "INTO",
    "reading": "イントゥ",
    "input": "INTO",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "挿入先の表を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-insert.html"
    }
  },
  {
    "id": "oss-db-basic-values",
    "prompt": "INSERT INTO t(id) ___ (3); の空欄は？",
    "answer": "VALUES",
    "reading": "バリューズ",
    "input": "VALUES",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "挿入する値の組を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-insert.html"
    }
  },
  {
    "id": "oss-db-basic-update-set",
    "prompt": "UPDATE t ___ name = 'A'; の空欄は？",
    "answer": "SET",
    "reading": "セット",
    "input": "SET",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "更新する列と値を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-update.html"
    }
  },
  {
    "id": "oss-db-basic-limit",
    "prompt": "SELECT * FROM t ORDER BY id ___ 10; 上位10行だけに制限する句の、PostgreSQLのLIMIT/OFFSET方式での空欄は？",
    "answer": "LIMIT",
    "reading": "リミット",
    "input": "LIMIT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "取得する行数の最大値を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-limit.html"
    }
  },
  {
    "id": "oss-db-basic-offset",
    "prompt": "SELECT * FROM t ORDER BY id LIMIT 10 ___ 20; 先頭20行を読み飛ばす句は？",
    "answer": "OFFSET",
    "reading": "オフセット",
    "input": "OFFSET",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定した行数を先に読み飛ばす。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-limit.html"
    }
  },
  {
    "id": "oss-db-basic-order-by",
    "prompt": "SELECT * FROM t ___ id ASC; 昇順に並べるための空欄は？",
    "answer": "ORDER BY",
    "reading": "オーダーバイ",
    "input": "ORDERBY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "結果の順序を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-order.html"
    },
    "inputPattern": "□□□□□ □□"
  },
  {
    "id": "oss-db-basic-distinct",
    "prompt": "SELECT ___ category FROM t; 重複した結果行を除く単語は？",
    "answer": "DISTINCT",
    "reading": "ディスティンクト",
    "input": "DISTINCT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "同一の結果行をまとめて一つにする。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-select-lists.html"
    }
  },
  {
    "id": "oss-db-basic-group-by",
    "prompt": "SELECT dept, count(*) FROM t ___ dept; 部門ごとに集計する句は？",
    "answer": "GROUP BY",
    "reading": "グループバイ",
    "input": "GROUPBY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "同一のグループキーを持つ行をグループ化する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html"
    },
    "inputPattern": "□□□□□ □□"
  },
  {
    "id": "oss-db-basic-having",
    "prompt": "GROUP BYで作ったグループの集計結果を条件で絞り込む句は？",
    "answer": "HAVING",
    "reading": "ハビング",
    "input": "HAVING",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "グループに対して条件を評価する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/queries-table-expressions.html"
    }
  },
  {
    "id": "oss-db-basic-exists",
    "prompt": "副問い合わせが少なくとも1行を返すかを判定するSQL述語：WHERE ___ (SELECT 1 FROM t); 空欄は？",
    "answer": "EXISTS",
    "reading": "エグジスツ",
    "input": "EXISTS",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "副問い合わせの結果に行がある場合に真となる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-subquery.html"
    }
  },
  {
    "id": "oss-db-basic-in",
    "prompt": "WHERE id ___ (1, 3, 5); 候補の値のいずれかと等しいかを判定する述語の空欄は？",
    "answer": "IN",
    "reading": "イン",
    "input": "IN",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "候補の値との一致を評価する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-comparisons.html"
    }
  },
  {
    "id": "oss-db-basic-not",
    "prompt": "論理条件を否定するSQL演算子のキーワードは？",
    "answer": "NOT",
    "reading": "ノット",
    "input": "NOT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "真と偽を反転し、不明（NULL）は不明のままとする。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-logical.html"
    }
  },
  {
    "id": "oss-db-basic-integer",
    "prompt": "PostgreSQLで4バイト符号付き整数の型の標準SQL名は？ INTの別名ではなく7文字の名称。",
    "answer": "INTEGER",
    "reading": "インテジャー",
    "input": "INTEGER",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "符号付き32ビット整数型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-smallint",
    "prompt": "2バイト符号付き整数を格納する標準SQLデータ型名は？",
    "answer": "SMALLINT",
    "reading": "スモールイント",
    "input": "SMALLINT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "符号付き16ビット整数型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-bigint",
    "prompt": "8バイト符号付き整数を格納する標準SQLデータ型名は？",
    "answer": "BIGINT",
    "reading": "ビッグイント",
    "input": "BIGINT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "符号付き64ビット整数型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-numeric",
    "prompt": "正確な十進数を格納する型で、SQL標準のDECIMALと同等のPostgreSQLの型名は？ 7文字で答えよ。",
    "answer": "NUMERIC",
    "reading": "ニューメリック",
    "input": "NUMERIC",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "浮動小数点数とは異なり、正確な十進数の計算に使える。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-decimal",
    "prompt": "正確な十進数型NUMERICと同義のSQL標準型で、Dから始まる型名は？",
    "answer": "DECIMAL",
    "reading": "デシマル",
    "input": "DECIMAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "PostgreSQLではNUMERICと同等に扱われる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-real",
    "prompt": "PostgreSQLの4バイト単精度浮動小数点型の標準SQL名は？",
    "answer": "REAL",
    "reading": "リアル",
    "input": "REAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "近似値を保持する浮動小数点数型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-double-precision",
    "prompt": "PostgreSQLの8バイト倍精度浮動小数点型を、FLOAT8ではなく標準SQL名2語で答えよ。",
    "answer": "DOUBLE PRECISION",
    "reading": "ダブルプレシジョン",
    "input": "DOUBLEPRECISION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "REALよりも多くの精度を持つ近似数値型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    },
    "inputPattern": "□□□□□□ □□□□□□□□□"
  },
  {
    "id": "oss-db-basic-char",
    "prompt": "固定長文字列型CHARACTERの4文字の別名は？",
    "answer": "CHAR",
    "reading": "キャラクター",
    "input": "CHAR",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定長に満たない文字列には空白が補われる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-character.html"
    }
  },
  {
    "id": "oss-db-basic-varchar",
    "prompt": "長さ上限を指定する可変長文字列型CHARACTER VARYINGの一語の別名は？",
    "answer": "VARCHAR",
    "reading": "バーチャー",
    "input": "VARCHAR",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定した文字数まで可変長で格納する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-character.html"
    }
  },
  {
    "id": "oss-db-basic-text",
    "prompt": "PostgreSQLで長さ上限を型宣言に指定しない可変長文字列の4文字の型名は？",
    "answer": "TEXT",
    "reading": "テキスト",
    "input": "TEXT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "任意長の文字列を格納する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-character.html"
    }
  },
  {
    "id": "oss-db-basic-boolean",
    "prompt": "真偽値を格納する7文字の標準SQL型名は？",
    "answer": "BOOLEAN",
    "reading": "ブーリアン",
    "input": "BOOLEAN",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "true、false、NULLを扱える。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-boolean.html"
    }
  },
  {
    "id": "oss-db-basic-date",
    "prompt": "時刻を含まず年月日を格納する標準SQL型名は？",
    "answer": "DATE",
    "reading": "デート",
    "input": "DATE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "日付の値を格納する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-time",
    "prompt": "日付を含まず時刻を格納する型の基本名は？",
    "answer": "TIME",
    "reading": "タイム",
    "input": "TIME",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "時刻を格納する。タイムゾーン付き等の型もある。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-timestamp",
    "prompt": "年月日と時刻を合わせて格納する型の基本名は？",
    "answer": "TIMESTAMP",
    "reading": "タイムスタンプ",
    "input": "TIMESTAMP",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "日付と時刻を格納し、タイムゾーン付き等の型もある。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-interval",
    "prompt": "時間間隔（例：3 days）を表す標準SQLのデータ型は？",
    "answer": "INTERVAL",
    "reading": "インターバル",
    "input": "INTERVAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "日付や時刻に加減算できる期間を表す。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-identity",
    "prompt": "PostgreSQLで自動採番の識別列を定義するSQL：id INTEGER GENERATED ALWAYS AS ___; 空欄は？",
    "answer": "IDENTITY",
    "reading": "アイデンティティ",
    "input": "IDENTITY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "識別列には暗黙のシーケンスを関連付けられる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtable.html"
    }
  },
  {
    "id": "oss-db-basic-serial",
    "prompt": "シーケンスによる自動採番の4バイト整数列を簡便に定義する、PostgreSQL固有の6文字の型風の記法は？",
    "answer": "SERIAL",
    "reading": "シリアル",
    "input": "SERIAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "実際にはINTEGER、シーケンス、既定値を組み合わせる記法。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-bigserial",
    "prompt": "シーケンスによる自動採番の8バイト整数列を簡便に定義する、PostgreSQL固有の型風の記法は？",
    "answer": "BIGSERIAL",
    "reading": "ビッグシリアル",
    "input": "BIGSERIAL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "64ビット整数型にシーケンスを組み合わせた記法。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-numeric.html"
    }
  },
  {
    "id": "oss-db-basic-bytea",
    "prompt": "PostgreSQLで可変長のバイナリデータを格納する型名は？",
    "answer": "BYTEA",
    "reading": "バイティーエー",
    "input": "BYTEA",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "バイト列を格納する型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-binary.html"
    }
  },
  {
    "id": "oss-db-basic-json",
    "prompt": "JSONの入力テキストについて空白やキー順序を保持するPostgreSQLの型名は？",
    "answer": "JSON",
    "reading": "ジェイソン",
    "input": "JSON",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "入力テキストをそのまま保持する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-json.html"
    }
  },
  {
    "id": "oss-db-basic-jsonb",
    "prompt": "JSONデータを分解したバイナリ形式で格納し、GINインデックスなどに対応する型名は？",
    "answer": "JSONB",
    "reading": "ジェイソンビー",
    "input": "JSONB",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "解析済みの形式で格納する。元の空白やキーの順序は保持しない。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-json.html"
    }
  },
  {
    "id": "oss-db-basic-null",
    "prompt": "SQLで値が不明または存在しないことを表すキーワードは？",
    "answer": "NULL",
    "reading": "ヌル",
    "input": "NULL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "空文字やゼロとは異なる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/functions-comparison.html"
    }
  },
  {
    "id": "oss-db-basic-create-table",
    "prompt": "表を新規作成するSQL：___ t (id INTEGER); 空欄は2語。",
    "answer": "CREATE TABLE",
    "reading": "クリエイトテーブル",
    "input": "CREATETABLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "列や制約を指定して表を新設する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtable.html"
    },
    "inputPattern": "□□□□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-alter-table",
    "prompt": "既存表に列を追加するSQL：___ t ADD COLUMN name TEXT; 空欄は2語。",
    "answer": "ALTER TABLE",
    "reading": "オルターテーブル",
    "input": "ALTERTABLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "表の構造を変更する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-altertable.html"
    },
    "inputPattern": "□□□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-drop-table",
    "prompt": "表とその定義を削除するSQL：___ t; 空欄は2語。",
    "answer": "DROP TABLE",
    "reading": "ドロップテーブル",
    "input": "DROPTABLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "表の定義ごと削除する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-droptable.html"
    },
    "inputPattern": "□□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-primary-key",
    "prompt": "表の各行を一意に識別する主キー制約のSQLキーワード2語は？",
    "answer": "PRIMARY KEY",
    "reading": "プライマリーキー",
    "input": "PRIMARYKEY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "一意性と非NULL性を要求し、一つの表に一つ定義できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    },
    "inputPattern": "□□□□□□□ □□□"
  },
  {
    "id": "oss-db-basic-foreign-key",
    "prompt": "他の表などのキーとの参照整合性を保証する外部キー制約のSQLキーワード2語は？",
    "answer": "FOREIGN KEY",
    "reading": "フォーリンキー",
    "input": "FOREIGNKEY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "参照先の行が存在するなどの整合性を保証する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    },
    "inputPattern": "□□□□□□□ □□□"
  },
  {
    "id": "oss-db-basic-references",
    "prompt": "外部キーの参照先を指定する：FOREIGN KEY (dept) ___ departments(id); 空欄は？",
    "answer": "REFERENCES",
    "reading": "リファレンシズ",
    "input": "REFERENCES",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "参照先の表と列を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    }
  },
  {
    "id": "oss-db-basic-unique",
    "prompt": "主キーではない列に重複値を禁止する制約を指定するSQLキーワードは？",
    "answer": "UNIQUE",
    "reading": "ユニーク",
    "input": "UNIQUE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "一意性を保証する。通常のUNIQUEではNULL同士は異なると扱われる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    }
  },
  {
    "id": "oss-db-basic-not-null",
    "prompt": "ある列にNULLを格納できないようにする制約のSQLキーワード2語は？",
    "answer": "NOT NULL",
    "reading": "ノットヌル",
    "input": "NOTNULL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "NULLを拒否する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    },
    "inputPattern": "□□□ □□□□"
  },
  {
    "id": "oss-db-basic-check",
    "prompt": "列の値が正であることを検査する制約：___ (amount > 0); 空欄は？",
    "answer": "CHECK",
    "reading": "チェック",
    "input": "CHECK",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "式が偽なら制約違反となる。NULLも禁止する場合はNOT NULLを併用する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-constraints.html"
    }
  },
  {
    "id": "oss-db-basic-default",
    "prompt": "列を省略したINSERTで使う既定値を指定するときのSQLキーワードは？",
    "answer": "DEFAULT",
    "reading": "デフォルト",
    "input": "DEFAULT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "列に明示値がない場合の既定値を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/ddl-default.html"
    }
  },
  {
    "id": "oss-db-basic-create-index",
    "prompt": "表tの列idにインデックスを作るSQL：___ ix ON t(id); 空欄は2語。",
    "answer": "CREATE INDEX",
    "reading": "クリエイトインデックス",
    "input": "CREATEINDEX",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "検索や整列などを高速化するための索引を作成する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createindex.html"
    },
    "inputPattern": "□□□□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-create-view",
    "prompt": "問い合わせを保存した通常のビューを作るSQL：___ v AS SELECT id FROM t; 空欄は2語。",
    "answer": "CREATE VIEW",
    "reading": "クリエイトビュー",
    "input": "CREATEVIEW",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "ビューは通常、行のデータそのものを保存せず問い合わせとして扱う。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createview.html"
    },
    "inputPattern": "□□□□□□ □□□□"
  },
  {
    "id": "oss-db-basic-materialized-view",
    "prompt": "問い合わせ結果を物理保存するビューを作る：CREATE ___ v AS SELECT id FROM t; 空欄は2語。",
    "answer": "MATERIALIZED VIEW",
    "reading": "マテリアライズドビュー",
    "input": "MATERIALIZEDVIEW",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "問い合わせ結果を保存し、必要に応じて更新できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-creatematerializedview.html"
    },
    "inputPattern": "□□□□□□□□□□□□ □□□□"
  },
  {
    "id": "oss-db-basic-refresh-materialized",
    "prompt": "既存のマテリアライズドビューを再計算するSQL：___ MATERIALIZED VIEW v; 空欄は？",
    "answer": "REFRESH",
    "reading": "リフレッシュ",
    "input": "REFRESH",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "問い合わせ結果を再取得して保存データを更新する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-refreshmaterializedview.html"
    }
  },
  {
    "id": "oss-db-basic-trigger",
    "prompt": "表のINSERTなどのイベントに応じて関数を自動実行する仕組みをCREATE ___ tr で定義する。空欄は？",
    "answer": "TRIGGER",
    "reading": "トリガー",
    "input": "TRIGGER",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "表に対するイベントを契機に動作する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtrigger.html"
    }
  },
  {
    "id": "oss-db-basic-sequence",
    "prompt": "連番を生成するデータベースオブジェクトをCREATE ___ seq;で作成する。空欄は？",
    "answer": "SEQUENCE",
    "reading": "シーケンス",
    "input": "SEQUENCE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "nextval関数などで新しい値を取得できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createsequence.html"
    }
  },
  {
    "id": "oss-db-basic-schema",
    "prompt": "表やビューなどをまとめる名前空間を作るSQL：CREATE ___ sales; 空欄は？",
    "answer": "SCHEMA",
    "reading": "スキーマ",
    "input": "SCHEMA",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "同じデータベース内でオブジェクトの名前を整理する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createschema.html"
    }
  },
  {
    "id": "oss-db-basic-tablespace",
    "prompt": "表やインデックスの物理的な保存場所を指定するオブジェクトの名前は？ CREATE ___ ts LOCATION '/path'; の空欄。",
    "answer": "TABLESPACE",
    "reading": "テーブルスペース",
    "input": "TABLESPACE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "データベースオブジェクトのファイルを指定した場所に置ける。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtablespace.html"
    }
  },
  {
    "id": "oss-db-basic-partition-by",
    "prompt": "表をidの範囲で分割する親表定義の末尾：___ RANGE(id); 空欄は2語。",
    "answer": "PARTITION BY",
    "reading": "パーティションバイ",
    "input": "PARTITIONBY",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "パーティションキーと分割方式を指定する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtable.html"
    },
    "inputPattern": "□□□□□□□□□ □□"
  },
  {
    "id": "oss-db-basic-partition-of",
    "prompt": "パーティション親表pの子表を作る：CREATE TABLE child ___ p FOR VALUES FROM (0) TO (10); 空欄は2語。",
    "answer": "PARTITION OF",
    "reading": "パーティションオブ",
    "input": "PARTITIONOF",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "親表のパーティションとして表を作る。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createtable.html"
    },
    "inputPattern": "□□□□□□□□□ □□"
  },
  {
    "id": "oss-db-basic-attach-partition",
    "prompt": "既存表childを親pへパーティションとして接続する：ALTER TABLE p ___ child FOR VALUES FROM (0) TO (10); 空欄は2語。",
    "answer": "ATTACH PARTITION",
    "reading": "アタッチパーティション",
    "input": "ATTACHPARTITION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "既存の表を親のパーティションとして登録する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-altertable.html"
    },
    "inputPattern": "□□□□□□ □□□□□□□□□"
  },
  {
    "id": "oss-db-basic-detach-partition",
    "prompt": "子表をパーティションの構成から外す：ALTER TABLE p ___ child; 空欄は2語。",
    "answer": "DETACH PARTITION",
    "reading": "デタッチパーティション",
    "input": "DETACHPARTITION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "子表を通常の独立した表にする。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-altertable.html"
    },
    "inputPattern": "□□□□□□ □□□□□□□□□"
  },
  {
    "id": "oss-db-basic-function",
    "prompt": "SELECTから呼び出して値を取得できるユーザ定義関数を作る：CREATE ___ f(...) RETURNS ...; 空欄は？",
    "answer": "FUNCTION",
    "reading": "ファンクション",
    "input": "FUNCTION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "引数と戻り型などを指定して関数を定義する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createfunction.html"
    }
  },
  {
    "id": "oss-db-basic-procedure",
    "prompt": "CALLで起動するストアドプロシージャを作る：CREATE ___ p(...) ...; 空欄は？",
    "answer": "PROCEDURE",
    "reading": "プロシージャ",
    "input": "PROCEDURE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "プロシージャを作る命令。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createprocedure.html"
    }
  },
  {
    "id": "oss-db-basic-call",
    "prompt": "PostgreSQLのプロシージャを単独のSQL文として呼ぶ：___ p(); 空欄は？",
    "answer": "CALL",
    "reading": "コール",
    "input": "CALL",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "プロシージャを実行する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-call.html"
    }
  },
  {
    "id": "oss-db-basic-plpgsql",
    "prompt": "PostgreSQLのSQL拡張手続き言語で、LANGUAGE plpgsql と指定する言語の一般表記は？ 英字大文字2字、スラッシュ、英字小文字2字、英字大文字3字。",
    "answer": "PL/pgSQL",
    "reading": "ピーエルピージーエスキューエル",
    "input": "PLpgSQL",
    "hint": "英字は大文字・小文字の区別に注意。",
    "explanation": "変数、条件分岐などの手続き的な処理をSQLと組み合わせる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/plpgsql.html"
    },
    "inputPattern": "□□/□□□□□"
  },
  {
    "id": "oss-db-basic-streaming-replication",
    "prompt": "WALレコードをプライマリからスタンバイへ逐次送る物理レプリケーション方式を「○○レプリケーション」と呼ぶ。○○のカタカナは？",
    "answer": "ストリーミング",
    "reading": "すとりーみんぐ",
    "input": "ストリーミング",
    "hint": "カタカナで入力。",
    "explanation": "WALを継続的に転送しスタンバイへ反映する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/warm-standby.html"
    }
  },
  {
    "id": "oss-db-basic-logical-replication",
    "prompt": "表の行変更を論理的に転送するレプリケーション方式を「○○レプリケーション」と呼ぶ。○○のカタカナ4文字は？",
    "answer": "ロジカル",
    "reading": "ろじかる",
    "input": "ロジカル",
    "hint": "カタカナで入力。",
    "explanation": "公開対象を表単位などで指定できる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/logical-replication.html"
    }
  },
  {
    "id": "oss-db-basic-publication",
    "prompt": "ロジカルレプリケーションの公開側を定義する：CREATE ___ p FOR TABLE t; 空欄は？",
    "answer": "PUBLICATION",
    "reading": "パブリケーション",
    "input": "PUBLICATION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "複製する変更を公開する側の定義。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createpublication.html"
    }
  },
  {
    "id": "oss-db-basic-subscription",
    "prompt": "ロジカルレプリケーションの購読側を定義する：CREATE ___ s CONNECTION '...' PUBLICATION p; 空欄は？",
    "answer": "SUBSCRIPTION",
    "reading": "サブスクリプション",
    "input": "SUBSCRIPTION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "公開側へ接続し変更を受信する。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/sql-createsubscription.html"
    }
  },
  {
    "id": "oss-db-basic-jsonpath",
    "prompt": "PostgreSQLのSQL/JSONパス式を格納する専用型の名称は？",
    "answer": "JSONPATH",
    "reading": "ジェイソンパス",
    "input": "JSONPATH",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "JSONデータ内の項目を探索するパス式に用いる。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-json.html"
    }
  },
  {
    "id": "oss-db-basic-character",
    "prompt": "固定長文字列型CHARの短縮形ではない、SQL標準の9文字の別名は？",
    "input": "CHARACTER",
    "answer": "CHARACTER",
    "reading": "キャラクター",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "CHARACTER(n)はCHAR(n)と同等の固定長文字列型。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-character.html"
    }
  },
  {
    "id": "oss-db-basic-character-varying",
    "prompt": "長さ上限付き可変長文字列VARCHARの正式なSQL標準型名を2語で答えよ。",
    "input": "CHARACTERVARYING",
    "answer": "CHARACTER VARYING",
    "reading": "キャラクターバイアリング",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "CHARACTER VARYING(n)はVARCHAR(n)と同等。",
    "source": {
      "kind": "original",
      "topic": "S3.1",
      "url": "https://www.postgresql.org/docs/14/datatype-character.html"
    },
    "inputPattern": "□□□□□□□□□ □□□□□□□"
  },
  {
    "id": "oss-db-basic-count",
    "prompt": "行数を数える集約関数：SELECT ___(*) FROM t; 空欄は？",
    "answer": "count",
    "reading": "カウント",
    "input": "count",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "count(*)は対象行をすべて数える。count(列)はNULLを除く。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html"
    }
  },
  {
    "id": "oss-db-basic-sum",
    "prompt": "数値の合計を求める集約関数名は？ 括弧不要。",
    "answer": "sum",
    "reading": "サム",
    "input": "sum",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "NULL以外の値を合計する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html"
    }
  },
  {
    "id": "oss-db-basic-avg",
    "prompt": "数値の算術平均を求める3文字の集約関数名は？",
    "answer": "avg",
    "reading": "アベレージ",
    "input": "avg",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "NULL以外の値の算術平均を計算する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html"
    }
  },
  {
    "id": "oss-db-basic-max",
    "prompt": "最大値を求める3文字の集約関数名は？",
    "answer": "max",
    "reading": "マックス",
    "input": "max",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "NULL以外の値の最大値を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html"
    }
  },
  {
    "id": "oss-db-basic-min",
    "prompt": "最小値を求める3文字の集約関数名は？",
    "answer": "min",
    "reading": "ミン",
    "input": "min",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "NULL以外の値の最小値を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-aggregate.html"
    }
  },
  {
    "id": "oss-db-basic-char-length",
    "prompt": "文字列の文字数を返すSQL標準の関数CHARACTER_LENGTHの短い別名は？ 小文字で。",
    "answer": "char_length",
    "reading": "チャーレングス",
    "input": "charlength",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "バイト数でなく文字数を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    },
    "inputPattern": "□□□□_□□□□□□"
  },
  {
    "id": "oss-db-basic-lower",
    "prompt": "文字列を小文字に変換する組み込み関数名は？",
    "answer": "lower",
    "reading": "ロウアー",
    "input": "lower",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データベースのロケールに従って小文字へ変換する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-upper",
    "prompt": "文字列を大文字に変換する組み込み関数名は？",
    "answer": "upper",
    "reading": "アッパー",
    "input": "upper",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "データベースのロケールに従って大文字へ変換する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-substring",
    "prompt": "文字列から指定位置・長さの部分文字列を得るSQL標準の関数名は？",
    "answer": "substring",
    "reading": "サブストリング",
    "input": "substring",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "文字列の一部を抜き出す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-replace",
    "prompt": "文字列中の指定した部分文字列を別の文字列へすべて置換する3引数の関数名は？",
    "answer": "replace",
    "reading": "リプレース",
    "input": "replace",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "指定した文字列の全出現箇所を置換する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-trim",
    "prompt": "文字列の先頭および末尾の空白などを削るSQL標準の4文字の関数名は？",
    "answer": "trim",
    "reading": "トリム",
    "input": "trim",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "指定した文字群を文字列の端から取り除く。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-like",
    "prompt": "文字列を%や_を使うパターンと照合する標準SQL述語は？ 4文字の大文字で。",
    "answer": "LIKE",
    "reading": "ライク",
    "input": "LIKE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "%は任意の長さ、_は任意の1文字に対応する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-matching.html"
    }
  },
  {
    "id": "oss-db-basic-similar-to",
    "prompt": "SQL標準の正規表現風のパターン照合をする述語（SIMILARで始まる2語）は？",
    "answer": "SIMILAR TO",
    "reading": "シミラートゥ",
    "input": "SIMILARTO",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "LIKEより豊富なパターンを使える。文字列全体がパターンに一致するか判定する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-matching.html"
    },
    "inputPattern": "□□□□□□□ □□"
  },
  {
    "id": "oss-db-basic-age",
    "prompt": "PostgreSQLで二つのタイムスタンプの差を年・月も含めた象徴的な間隔として返す3文字の関数は？",
    "answer": "age",
    "reading": "エイジ",
    "input": "age",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "年や月を含むintervalとして日時の差を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-now",
    "prompt": "PostgreSQLでトランザクション開始時刻を返すCURRENT_TIMESTAMPに相当する3文字の関数名は？",
    "answer": "now",
    "reading": "ナウ",
    "input": "now",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "同一トランザクションでは一定の時刻を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-current-date",
    "prompt": "SQL標準の日時値で、現在のトランザクションの開始時点の日付を返すキーワードは？",
    "answer": "CURRENT_DATE",
    "reading": "カレントデート",
    "input": "CURRENTDATE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "現在の日付をDATE型で返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    },
    "inputPattern": "□□□□□□□_□□□□"
  },
  {
    "id": "oss-db-basic-current-timestamp",
    "prompt": "トランザクション開始時点の日時を返すSQL標準の日時キーワードは？（PostgreSQL固有のnow()ではない。）",
    "answer": "CURRENT_TIMESTAMP",
    "reading": "カレントタイムスタンプ",
    "input": "CURRENTTIMESTAMP",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "トランザクション開始時点のタイムスタンプを返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    },
    "inputPattern": "□□□□□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-statement-timestamp",
    "prompt": "PostgreSQLで現在のSQL文の開始時刻を返す、名前がstatementから始まる関数名は？",
    "answer": "statement_timestamp",
    "reading": "ステートメントタイムスタンプ",
    "input": "statementtimestamp",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "文の開始時刻を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    },
    "inputPattern": "□□□□□□□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-clock-timestamp",
    "prompt": "PostgreSQLでSQL文の実行中であっても刻々と変化する実時刻を返す関数名は？",
    "answer": "clock_timestamp",
    "reading": "クロックタイムスタンプ",
    "input": "clocktimestamp",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "実際の現在時刻を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    },
    "inputPattern": "□□□□□_□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-current-time",
    "prompt": "現在のトランザクション開始時点の時刻をTIME型（タイムゾーン付き）として得るSQL標準キーワードは？",
    "answer": "CURRENT_TIME",
    "reading": "カレントタイム",
    "input": "CURRENTTIME",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "時刻をタイムゾーン付きで返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    },
    "inputPattern": "□□□□□□□_□□□□"
  },
  {
    "id": "oss-db-basic-extract",
    "prompt": "日付から年を取り出すSQL：SELECT ___(YEAR FROM v); 空欄は？（大文字）",
    "answer": "EXTRACT",
    "reading": "エクストラクト",
    "input": "EXTRACT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "日付時刻値から指定したフィールドを取り出す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-datetime.html"
    }
  },
  {
    "id": "oss-db-basic-to-char",
    "prompt": "日付や数値を指定した書式の文字列に変換するPostgreSQLの関数名は？",
    "answer": "to_char",
    "reading": "トゥーチャー",
    "input": "tochar",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "例えば日付をYYYY-MM-DD形式に変換できる。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-formatting.html"
    },
    "inputPattern": "□□_□□□□"
  },
  {
    "id": "oss-db-basic-abs",
    "prompt": "数値の絶対値を求める3文字の関数名は？",
    "answer": "abs",
    "reading": "アブソリュート",
    "input": "abs",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "負数は符号を取り除き絶対値を返す。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-math.html"
    }
  },
  {
    "id": "oss-db-basic-mod",
    "prompt": "整数の除算の余りを返す3文字の関数名は？",
    "answer": "mod",
    "reading": "モッド",
    "input": "mod",
    "hint": "半角英小文字・数字で入力。",
    "explanation": "剰余を求める関数。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-math.html"
    }
  },
  {
    "id": "oss-db-basic-concat-operator",
    "prompt": "PostgreSQLの文字列型に対する縦棒2個の演算子は、二つの文字列を何するためのものか？ 漢字2文字の読みで。",
    "input": "れんけつ",
    "answer": "連結",
    "reading": "れんけつ",
    "hint": "ひらがなで入力。",
    "explanation": "縦棒2個の演算子は文字列をつなげる演算子。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-string.html"
    }
  },
  {
    "id": "oss-db-basic-regex-operator",
    "prompt": "PostgreSQLで文字列に対してチルダ（~）を使う一致演算子はPOSIXの何によるパターン照合を行うか？ 漢字4文字の読みで。",
    "input": "せいきひょうげん",
    "answer": "正規表現",
    "reading": "せいきひょうげん",
    "hint": "ひらがなで入力。",
    "explanation": "POSIX正規表現に文字列が一致するか判定する。",
    "source": {
      "kind": "original",
      "topic": "S3.2",
      "url": "https://www.postgresql.org/docs/14/functions-matching.html"
    }
  },
  {
    "id": "oss-db-basic-begin",
    "prompt": "明示的にトランザクションを開始するSQL命令で、PostgreSQLの5文字の短い形式は？",
    "answer": "BEGIN",
    "reading": "ビギン",
    "input": "BEGIN",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "明示的トランザクションブロックを開始する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-begin.html"
    }
  },
  {
    "id": "oss-db-basic-commit",
    "prompt": "トランザクションの変更を確定するSQL命令は？ 英字6文字の命令。",
    "answer": "COMMIT",
    "reading": "コミット",
    "input": "COMMIT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "現在のトランザクションを正常終了し、変更を確定する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-commit.html"
    }
  },
  {
    "id": "oss-db-basic-rollback",
    "prompt": "トランザクション中の変更を取り消すSQL命令は？ ABORTでない8文字の命令。",
    "answer": "ROLLBACK",
    "reading": "ロールバック",
    "input": "ROLLBACK",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "トランザクションを取り消す。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-rollback.html"
    }
  },
  {
    "id": "oss-db-basic-savepoint",
    "prompt": "トランザクション途中に後から戻れる目印を設定する：___ p; 空欄は？",
    "answer": "SAVEPOINT",
    "reading": "セーブポイント",
    "input": "SAVEPOINT",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "後でROLLBACK TO SAVEPOINTを使って部分的に取り消せる。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-savepoint.html"
    }
  },
  {
    "id": "oss-db-basic-set-transaction",
    "prompt": "現在のトランザクションの分離レベルを指定する：___ ISOLATION LEVEL SERIALIZABLE; 空欄は2語。",
    "answer": "SET TRANSACTION",
    "reading": "セットトランザクション",
    "input": "SETTRANSACTION",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "現在のトランザクションの特性を設定する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-set-transaction.html"
    },
    "inputPattern": "□□□ □□□□□□□□□□□"
  },
  {
    "id": "oss-db-basic-read-committed",
    "prompt": "PostgreSQLの既定のトランザクション分離レベルは？ 英語2語で。",
    "answer": "READ COMMITTED",
    "reading": "リードコミッティド",
    "input": "READCOMMITTED",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "通常のSELECTでは文ごとにスナップショットを取り直す。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html"
    },
    "inputPattern": "□□□□ □□□□□□□□□"
  },
  {
    "id": "oss-db-basic-repeatable-read",
    "prompt": "PostgreSQLで最初の非トランザクション制御文の時点のスナップショットを使用し、シリアライゼーション異常は許容する分離レベルは？ 英語2語。",
    "answer": "REPEATABLE READ",
    "reading": "リピータブルリード",
    "input": "REPEATABLEREAD",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "他トランザクションの後続の確定変更は通常のSELECTからは見えない。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html"
    },
    "inputPattern": "□□□□□□□□□□ □□□□"
  },
  {
    "id": "oss-db-basic-serializable",
    "prompt": "複数のトランザクションが逐次実行された場合と整合することを保証する最も厳格な分離レベルの英語名は？",
    "answer": "SERIALIZABLE",
    "reading": "シリアライザブル",
    "input": "SERIALIZABLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "整合しない競合を検出した場合にはトランザクションを失敗させる。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html"
    }
  },
  {
    "id": "oss-db-basic-lock-table",
    "prompt": "表tに明示的に排他アクセス用ロックを要求する：___ t IN ACCESS EXCLUSIVE MODE; 空欄は2語。",
    "answer": "LOCK TABLE",
    "reading": "ロックテーブル",
    "input": "LOCKTABLE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "指定のモードでテーブルロックを取得する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-lock.html"
    },
    "inputPattern": "□□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-for-update",
    "prompt": "既存行を更新する目的でSELECT時に行ロックを取得する最も強い行ロック句：SELECT * FROM t WHERE id = 1 ___; 空欄は2語。",
    "answer": "FOR UPDATE",
    "reading": "フォーアップデート",
    "input": "FORUPDATE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "選択した行の更新等を他トランザクションと排他制御する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-select.html"
    },
    "inputPattern": "□□□ □□□□□□"
  },
  {
    "id": "oss-db-basic-for-share",
    "prompt": "SELECTで対象行に共有ロックを取得する句のうち、FOR KEY SHAREより強い2語の句は？",
    "answer": "FOR SHARE",
    "reading": "フォーシェア",
    "input": "FORSHARE",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "他のFOR SHARE等とは両立するが、更新系のロックとは競合する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/sql-select.html"
    },
    "inputPattern": "□□□ □□□□□"
  },
  {
    "id": "oss-db-basic-deadlock",
    "prompt": "二つ以上のトランザクションが相互に必要なロックを保持して待ち続ける状態の名称は？ カタカナ。",
    "answer": "デッドロック",
    "reading": "でっどろっく",
    "input": "デッドロック",
    "hint": "カタカナで入力。",
    "explanation": "PostgreSQLはデッドロックを検出し、一つのトランザクションを中止する。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/explicit-locking.html"
    }
  },
  {
    "id": "oss-db-basic-read-uncommitted",
    "prompt": "SQL標準ではダーティリードを許容するが、PostgreSQLではREAD COMMITTEDと同じ挙動になる分離レベルは？ 英語2語。",
    "input": "READUNCOMMITTED",
    "answer": "READ UNCOMMITTED",
    "reading": "リードアンコミッティド",
    "hint": "半角英大文字・数字で入力。",
    "explanation": "PostgreSQLではREAD UNCOMMITTEDを指定してもREAD COMMITTEDと同じ実装動作になる。",
    "source": {
      "kind": "original",
      "topic": "S3.3",
      "url": "https://www.postgresql.org/docs/14/transaction-iso.html"
    },
    "inputPattern": "□□□□ □□□□□□□□□□□"
  }
];

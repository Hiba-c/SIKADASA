# ERD SIKADASA

Diagram ini menggambarkan skema aplikasi berdasarkan migration Laravel. Kolom
`created_at` dan `updated_at` yang tersedia di banyak tabel tidak ditampilkan
agar diagram lebih mudah dibaca.

```mermaid
erDiagram
    USERS {
        bigint id PK
        string name
        string username UK
        string email UK
        string phone
        string password
        string role
        boolean is_active
        timestamp last_login_at
    }

    MEMBERS {
        bigint id PK
        string registration_code UK
        string full_name
        text address
        string house_number
        string phone
        date joined_at
        text notes
        string status
        timestamp inactive_at
        text inactive_reason
        bigint created_by FK
    }

    CASH_CATEGORIES {
        bigint id PK
        string name
        string type
        text description
        boolean is_active
    }

    CASH_TRANSACTIONS {
        bigint id PK
        string transaction_number UK
        bigint category_id FK
        string transaction_type
        string payer_name
        date transaction_date
        decimal amount
        text description
        string status
        bigint created_by FK
        bigint reversed_by FK
        timestamp reversed_at
        text reversal_reason
    }

    SAVINGS_ACCOUNTS {
        bigint id PK
        bigint member_id FK_UK
        decimal current_balance
        string status
    }

    SAVINGS_TRANSACTIONS {
        bigint id PK
        string transaction_number UK
        bigint savings_account_id FK
        string type
        decimal amount
        date transaction_date
        text description
        string status
        bigint created_by FK
        bigint reversed_by FK
        timestamp reversed_at
        text reversal_reason
        bigint savings_payout_item_id FK
    }

    SAVINGS_PAYOUT_BATCHES {
        bigint id PK
        smallint hijri_year UK
        date payout_date
        string status
        decimal total_due
        decimal total_paid
        bigint created_by FK
        bigint approved_by FK
        timestamp approved_at
        bigint last_processed_by FK
        timestamp last_processed_at
    }

    SAVINGS_PAYOUT_ITEMS {
        bigint id PK
        bigint savings_payout_batch_id FK
        bigint savings_account_id FK
        decimal amount_due
        decimal amount_paid
    }

    ARISAN_CYCLES {
        bigint id PK
        string cycle_number UK
        string name
        decimal contribution_amount
        string status
        date started_at
        date completed_at
        bigint created_by FK
    }

    ARISAN_PARTICIPANTS {
        bigint id PK
        bigint cycle_id FK
        bigint member_id FK
        boolean has_won
        timestamp won_at
    }

    ARISAN_ROUNDS {
        bigint id PK
        bigint cycle_id FK
        smallint round_number
        date round_date
        string status
        bigint winner_participant_id FK
        decimal total_collected
        timestamp drawn_at
        bigint drawn_by FK
    }

    ARISAN_PAYMENTS {
        bigint id PK
        bigint round_id FK
        bigint participant_id FK
        string transaction_number UK
        decimal amount
        date payment_date
        string status
        bigint created_by FK
    }

    ARISAN_PAYOUTS {
        bigint id PK
        bigint round_id FK
        bigint winner_participant_id FK
        string payout_number UK
        decimal amount
        date payout_date
        string status
        bigint created_by FK
    }

    LOANS {
        bigint id PK
        string loan_number UK
        bigint member_id FK
        decimal principal_amount
        decimal service_rate
        decimal service_amount
        decimal total_obligation
        smallint installment_count
        date application_date
        timestamp approved_at
        timestamp disbursed_at
        string status
        bigint approved_by FK
        bigint created_by FK
    }

    LOAN_INSTALLMENTS {
        bigint id PK
        bigint loan_id FK
        smallint installment_number
        date due_date
        decimal principal_due
        decimal service_due
        decimal principal_paid
        decimal service_paid
        string status
    }

    LOAN_PAYMENTS {
        bigint id PK
        string payment_number UK
        bigint loan_id FK
        date payment_date
        decimal principal_amount
        decimal service_amount
        decimal total_amount
        string status
        bigint received_by FK
    }

    ACCOUNTS {
        bigint id PK
        string account_code UK
        string account_name
        string account_type
        boolean is_active
    }

    JOURNAL_ENTRIES {
        bigint id PK
        string transaction_number UK
        date transaction_date
        text description
        string reference_type
        bigint reference_id
        string status
        bigint created_by FK
        timestamp posted_at
    }

    JOURNAL_LINES {
        bigint id PK
        bigint journal_entry_id FK
        bigint account_id FK
        decimal debit
        decimal credit
        text description
    }

    TRANSACTION_SEQUENCES {
        bigint id PK
        string prefix
        string period
        integer last_number
    }

    AUDIT_LOGS {
        bigint id PK
        bigint user_id FK
        string action
        string module
        string entity_type
        bigint entity_id
        json old_values
        json new_values
        string ip_address
        text user_agent
        timestamp created_at
    }

    ORGANIZATION_SETTINGS {
        bigint id PK
        string organization_name
        text address
        string logo_path
        string chairman_name
        string treasurer_name
        string phone
        string email
        decimal arisan_contribution_amount
        decimal loan_service_rate
        text receipt_footer
    }

    USERS o|--o{ MEMBERS : creates
    CASH_CATEGORIES ||--o{ CASH_TRANSACTIONS : categorizes
    USERS o|--o{ CASH_TRANSACTIONS : creates
    USERS o|--o{ CASH_TRANSACTIONS : reverses

    MEMBERS ||--o| SAVINGS_ACCOUNTS : owns
    SAVINGS_ACCOUNTS ||--o{ SAVINGS_TRANSACTIONS : has
    USERS o|--o{ SAVINGS_TRANSACTIONS : creates
    USERS o|--o{ SAVINGS_TRANSACTIONS : reverses
    SAVINGS_PAYOUT_ITEMS o|--o{ SAVINGS_TRANSACTIONS : records
    SAVINGS_PAYOUT_BATCHES ||--o{ SAVINGS_PAYOUT_ITEMS : contains
    SAVINGS_ACCOUNTS ||--o{ SAVINGS_PAYOUT_ITEMS : receives
    USERS o|--o{ SAVINGS_PAYOUT_BATCHES : creates
    USERS o|--o{ SAVINGS_PAYOUT_BATCHES : approves
    USERS o|--o{ SAVINGS_PAYOUT_BATCHES : processes

    ARISAN_CYCLES ||--o{ ARISAN_PARTICIPANTS : includes
    MEMBERS ||--o{ ARISAN_PARTICIPANTS : joins
    ARISAN_CYCLES ||--o{ ARISAN_ROUNDS : has
    ARISAN_PARTICIPANTS o|--o{ ARISAN_ROUNDS : wins
    USERS o|--o{ ARISAN_ROUNDS : draws
    ARISAN_ROUNDS ||--o{ ARISAN_PAYMENTS : collects
    ARISAN_PARTICIPANTS ||--o{ ARISAN_PAYMENTS : pays
    USERS o|--o{ ARISAN_PAYMENTS : records
    ARISAN_ROUNDS ||--o{ ARISAN_PAYOUTS : pays_out
    ARISAN_PARTICIPANTS ||--o{ ARISAN_PAYOUTS : receives
    USERS o|--o{ ARISAN_PAYOUTS : creates
    USERS o|--o{ ARISAN_CYCLES : creates

    MEMBERS ||--o{ LOANS : applies_for
    USERS o|--o{ LOANS : creates
    USERS o|--o{ LOANS : approves
    LOANS ||--o{ LOAN_INSTALLMENTS : schedules
    LOANS ||--o{ LOAN_PAYMENTS : receives
    USERS o|--o{ LOAN_PAYMENTS : receives_payment

    JOURNAL_ENTRIES ||--o{ JOURNAL_LINES : contains
    ACCOUNTS ||--o{ JOURNAL_LINES : posted_to
    USERS o|--o{ JOURNAL_ENTRIES : creates
    USERS o|--o{ AUDIT_LOGS : performs
```

## Catatan relasi

- Notasi cardinality Mermaid pada diagram: `||` = tepat satu, `o|` = nol atau
  satu, `|{` = satu atau banyak, dan `o{` = nol atau banyak. Dibaca dari kiri
  ke kanan; contohnya `A ||--o{ B` berarti satu `A` dapat memiliki nol atau
  banyak `B`, sedangkan setiap `B` terkait tepat satu `A`.
- Ringkasan cardinality relasi:

  | Relasi | Cardinality |
  | --- | --- |
  | `users` → `members` | `1 : 0..*`; tiap member punya `0..1` pembuat |
  | `cash_categories` → `cash_transactions` | `1 : 0..*` |
  | `users` → transaksi kas/simpanan, pembayaran, pencairan, siklus, putaran, jurnal, dan log audit | `1 : 0..*`; tiap record punya `0..1` user terkait |
  | `members` → `savings_accounts` | `1 : 0..1`; tiap akun dimiliki tepat `1` member |
  | `savings_accounts` → `savings_transactions` | `1 : 0..*` |
  | `savings_payout_batches` → `savings_payout_items` | `1 : 0..*` |
  | `savings_accounts` → `savings_payout_items` | `1 : 0..*` |
  | `savings_payout_items` → `savings_transactions` | `1 : 0..*`; tiap transaksi terkait `0..1` item |
  | `arisan_cycles` → `arisan_participants` dan `arisan_rounds` | `1 : 0..*` |
  | `members` → `arisan_participants` dan `loans` | `1 : 0..*` |
  | `arisan_participants` → `arisan_rounds` sebagai pemenang | `1 : 0..*`; tiap putaran punya `0..1` pemenang |
  | `arisan_rounds` → `arisan_payments` dan `arisan_payouts` | `1 : 0..*` |
  | `arisan_participants` → `arisan_payments` dan `arisan_payouts` | `1 : 0..*` |
  | `loans` → `loan_installments` dan `loan_payments` | `1 : 0..*` |
  | `journal_entries` → `journal_lines` | `1 : 0..*` |
  | `accounts` → `journal_lines` | `1 : 0..*` |

- `FK_UK` menandakan `member_id` pada `savings_accounts` adalah foreign key
  sekaligus unique, sehingga satu anggota memiliki paling banyak satu akun
  simpanan.
- `UK` pada gabungan kolom merujuk ke unique constraint gabungan: `name + type`
  pada kategori kas, `batch + savings_account` pada item pencairan,
  `cycle + member` pada peserta arisan, `cycle + round_number` pada putaran,
  `round + participant` pada pembayaran arisan, `loan + installment_number`
  pada angsuran, dan `prefix + period` pada sequence transaksi.
- Relasi `journal_entries.reference_type + reference_id` dan
  `audit_logs.entity_type + entity_id` bersifat polimorfik tanpa foreign key
  langsung ke tabel domain.
- `loan_payments` terhubung ke pinjaman, bukan langsung ke angsuran; skema tidak
  menyediakan foreign key pembayaran ke `loan_installments`.
- Tabel infrastruktur Laravel seperti cache, queue/job, session, password reset,
  dan migrations tidak ditampilkan.

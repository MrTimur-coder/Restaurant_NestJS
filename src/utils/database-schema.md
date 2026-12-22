users:
- id: unique
- name: string
- email: unique
- password: hashed
- user_type: enum UT
- created_at: date
- active: boolean

products:
- id: unique
- product_name: string
- product_price: number
- product_category: enum PC

orders:
- id: unique
- customer (ManyToOne)
- product (ManyToOne)
- order_status: enum OS
- delivery_status: enum DS
- order_date: date

Connections between entities/tables:
 - One User can have Many Orders, but the same One order can't have Many Users (ManyToOne)
 - One Order can have Many Products, but the same product can't have Many Orders (ManyToOne)
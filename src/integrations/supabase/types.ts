export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.17"
  }
  public: {
    Tables: {
      branches: {
        Row: {
          active: boolean
          address: string | null
          created_at: string
          id: string
          name: string
          organization_id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          name: string
          organization_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          address?: string | null
          created_at?: string
          id?: string
          name?: string
          organization_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "branches_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      customers: {
        Row: {
          address: string | null
          created_at: string
          document: string | null
          email: string | null
          id: string
          kind: string
          name: string
          notes: string | null
          organization_id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          kind?: string
          name: string
          notes?: string | null
          organization_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          kind?: string
          name?: string
          notes?: string | null
          organization_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "customers_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      devices: {
        Row: {
          accessories: string | null
          brand: string | null
          category: string
          condition_notes: string | null
          created_at: string
          customer_id: string
          id: string
          model: string | null
          organization_id: string
          serial_number: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          accessories?: string | null
          brand?: string | null
          category: string
          condition_notes?: string | null
          created_at?: string
          customer_id: string
          id?: string
          model?: string | null
          organization_id: string
          serial_number?: string | null
          updated_at?: string
        }
        Update: {
          accessories?: string | null
          brand?: string | null
          category?: string
          condition_notes?: string | null
          created_at?: string
          customer_id?: string
          id?: string
          model?: string | null
          organization_id?: string
          serial_number?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "devices_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "devices_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      financial_entries: {
        Row: {
          amount: number
          branch_id: string | null
          category: string
          created_at: string
          created_by: string | null
          department: string
          description: string
          due_date: string | null
          entry_date: string
          entry_type: Database["public"]["Enums"]["financial_type"]
          id: string
          notes: string | null
          order_id: string | null
          organization_id: string
          paid_at: string | null
          payment_method: string | null
          sale_id: string | null
          status: Database["public"]["Enums"]["financial_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          branch_id?: string | null
          category: string
          created_at?: string
          created_by?: string | null
          department?: string
          description: string
          due_date?: string | null
          entry_date?: string
          entry_type: Database["public"]["Enums"]["financial_type"]
          id?: string
          notes?: string | null
          order_id?: string | null
          organization_id: string
          paid_at?: string | null
          payment_method?: string | null
          sale_id?: string | null
          status?: Database["public"]["Enums"]["financial_status"]
          updated_at?: string
        }
        Update: {
          amount?: number
          branch_id?: string | null
          category?: string
          created_at?: string
          created_by?: string | null
          department?: string
          description?: string
          due_date?: string | null
          entry_date?: string
          entry_type?: Database["public"]["Enums"]["financial_type"]
          id?: string
          notes?: string | null
          order_id?: string | null
          organization_id?: string
          paid_at?: string | null
          payment_method?: string | null
          sale_id?: string | null
          status?: Database["public"]["Enums"]["financial_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "financial_entries_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_entries_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_entries_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "financial_entries_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_items: {
        Row: {
          active: boolean
          branch_id: string | null
          brand: string | null
          category: string | null
          cost: number
          created_at: string
          id: string
          item_type: string
          location: string | null
          minimum_quantity: number
          model: string | null
          name: string
          organization_id: string
          part_type: string | null
          price: number
          quality: string | null
          quantity: number
          sku: string | null
          supplier: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          cost?: number
          created_at?: string
          id?: string
          item_type?: string
          location?: string | null
          minimum_quantity?: number
          model?: string | null
          name: string
          organization_id: string
          part_type?: string | null
          price?: number
          quality?: string | null
          quantity?: number
          sku?: string | null
          supplier?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          branch_id?: string | null
          brand?: string | null
          category?: string | null
          cost?: number
          created_at?: string
          id?: string
          item_type?: string
          location?: string | null
          minimum_quantity?: number
          model?: string | null
          name?: string
          organization_id?: string
          part_type?: string | null
          price?: number
          quality?: string | null
          quantity?: number
          sku?: string | null
          supplier?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "inventory_items_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      inventory_movements: {
        Row: {
          created_at: string
          created_by: string | null
          id: string
          inventory_item_id: string
          movement_type: string
          notes: string | null
          order_id: string | null
          organization_id: string
          quantity: number
          unit_cost: number | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          id?: string
          inventory_item_id: string
          movement_type: string
          notes?: string | null
          order_id?: string | null
          organization_id: string
          quantity: number
          unit_cost?: number | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          id?: string
          inventory_item_id?: string
          movement_type?: string
          notes?: string | null
          order_id?: string | null
          organization_id?: string
          quantity?: number
          unit_cost?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "inventory_movements_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_inventory_item_id_fkey"
            columns: ["inventory_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "inventory_movements_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_events: {
        Row: {
          created_at: string
          description: string
          event_type: string
          id: string
          metadata: NonNullable<Json>
          order_id: string
          organization_id: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          event_type: string
          id?: string
          metadata?: NonNullable<Json>
          order_id: string
          organization_id: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          description?: string
          event_type?: string
          id?: string
          metadata?: NonNullable<Json>
          order_id?: string
          organization_id?: string
          user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_events_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_events_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_events_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      order_photos: {
        Row: {
          created_at: string
          id: string
          order_id: string
          organization_id: string
          storage_path: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          organization_id: string
          storage_path: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          organization_id?: string
          storage_path?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_photos_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_photos_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_quotes: {
        Row: {
          amount: number
          company_name: string
          created_at: string
          decided_at: string | null
          description: string
          device: string
          expires_at: string
          id: string
          order_id: string
          order_number: number
          organization_id: string
          status: string
          token: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          company_name: string
          created_at?: string
          decided_at?: string | null
          description: string
          device: string
          expires_at?: string
          id?: string
          order_id: string
          order_number: number
          organization_id: string
          status?: string
          token?: string
        }
        Update: {
          amount?: number
          company_name?: string
          created_at?: string
          decided_at?: string | null
          description?: string
          device?: string
          expires_at?: string
          id?: string
          order_id?: string
          order_number?: number
          organization_id?: string
          status?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_quotes_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_quotes_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      order_tracking_links: {
        Row: {
          created_at: string
          id: string
          order_id: string
          organization_id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          order_id: string
          organization_id: string
          token?: string
        }
        Update: {
          created_at?: string
          id?: string
          order_id?: string
          organization_id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "order_tracking_links_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: true
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_tracking_links_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      organization_members: {
        Row: {
          active: boolean
          created_at: string
          id: string
          organization_id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          id?: string
          organization_id: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          active?: boolean
          created_at?: string
          id?: string
          organization_id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "organization_members_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "organization_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      organizations: {
        Row: {
          address: string | null
          created_at: string
          document: string | null
          email: string | null
          id: string
          logo_url: string | null
          name: string
          phone: string | null
          plan: string
          subscription_status: string
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          address?: string | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name: string
          phone?: string | null
          plan?: string
          subscription_status?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          address?: string | null
          created_at?: string
          document?: string | null
          email?: string | null
          id?: string
          logo_url?: string | null
          name?: string
          phone?: string | null
          plan?: string
          subscription_status?: string
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      platform_admins: {
        Row: {
          created_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "platform_admins_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          full_name: string
          id: string
          phone: string | null
          updated_at: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string
          full_name: string
          id: string
          phone?: string | null
          updated_at?: string
          username?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          full_name?: string
          id?: string
          phone?: string | null
          updated_at?: string
          username?: string | null
        }
        Relationships: []
      }
      public_subscription_purchases: {
        Row: {
          activated_at: string | null
          activation_expires_at: string | null
          activation_token_hash: string | null
          browser_token_hash: string
          company_name: string
          created_at: string
          document: string
          email: string
          environment: string
          expires_at: string
          full_name: string
          gateway_session_id: string | null
          id: string
          invite_token_hash: string | null
          last_event_at: string | null
          organization_id: string | null
          paid_at: string | null
          paid_payload: Json | null
          price_id: string
          provisioning_until: string | null
          status: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          activated_at?: string | null
          activation_expires_at?: string | null
          activation_token_hash?: string | null
          browser_token_hash: string
          company_name: string
          created_at?: string
          document: string
          email: string
          environment: string
          expires_at?: string
          full_name: string
          gateway_session_id?: string | null
          id?: string
          invite_token_hash?: string | null
          last_event_at?: string | null
          organization_id?: string | null
          paid_at?: string | null
          paid_payload?: Json | null
          price_id: string
          provisioning_until?: string | null
          status?: string
          user_id?: string | null
        }
        Update: {
          activated_at?: string | null
          activation_expires_at?: string | null
          activation_token_hash?: string | null
          browser_token_hash?: string
          company_name?: string
          created_at?: string
          document?: string
          email?: string
          environment?: string
          expires_at?: string
          full_name?: string
          gateway_session_id?: string | null
          id?: string
          invite_token_hash?: string | null
          last_event_at?: string | null
          organization_id?: string | null
          paid_at?: string | null
          paid_payload?: Json | null
          price_id?: string
          provisioning_until?: string | null
          status?: string
          user_id?: string | null
        }
        Relationships: []
      }
      purchase_reminders: {
        Row: {
          detail: string | null
          provider_message_id: string | null
          purchase_id: string
          sent_at: string
          status: string
        }
        ComputedFields: never
        Insert: {
          detail?: string | null
          provider_message_id?: string | null
          purchase_id: string
          sent_at?: string
          status?: string
        }
        Update: {
          detail?: string | null
          provider_message_id?: string | null
          purchase_id?: string
          sent_at?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "purchase_reminders_purchase_id_fkey"
            columns: ["purchase_id"]
            isOneToOne: true
            referencedRelation: "public_subscription_purchases"
            referencedColumns: ["id"]
          },
        ]
      }
      sale_items: {
        Row: {
          description: string
          id: string
          inventory_item_id: string | null
          organization_id: string
          quantity: number
          sale_id: string
          unit_cost: number
          unit_price: number
        }
        ComputedFields: never
        Insert: {
          description: string
          id?: string
          inventory_item_id?: string | null
          organization_id: string
          quantity: number
          sale_id: string
          unit_cost?: number
          unit_price?: number
        }
        Update: {
          description?: string
          id?: string
          inventory_item_id?: string | null
          organization_id?: string
          quantity?: number
          sale_id?: string
          unit_cost?: number
          unit_price?: number
        }
        Relationships: [
          {
            foreignKeyName: "sale_items_inventory_item_id_fkey"
            columns: ["inventory_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "sales"
            referencedColumns: ["id"]
          },
        ]
      }
      sales: {
        Row: {
          created_at: string
          created_by: string | null
          customer_id: string | null
          department: string
          discount: number
          id: string
          notes: string | null
          number: number
          organization_id: string
          payment_method: string | null
          service_order_id: string | null
          sold_at: string
          subtotal: number
          total: number
          type: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          department: string
          discount?: number
          id?: string
          notes?: string | null
          number?: never
          organization_id: string
          payment_method?: string | null
          service_order_id?: string | null
          sold_at?: string
          subtotal?: number
          total?: number
          type: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          customer_id?: string | null
          department?: string
          discount?: number
          id?: string
          notes?: string | null
          number?: never
          organization_id?: string
          payment_method?: string | null
          service_order_id?: string | null
          sold_at?: string
          subtotal?: number
          total?: number
          type?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_service_order_id_fkey"
            columns: ["service_order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
        ]
      }
      service_order_items: {
        Row: {
          cost: number
          created_at: string
          description: string
          id: string
          inventory_item_id: string | null
          item_type: string
          order_id: string
          organization_id: string
          quantity: number
          unit_price: number
          warranty_days: number
        }
        ComputedFields: never
        Insert: {
          cost?: number
          created_at?: string
          description: string
          id?: string
          inventory_item_id?: string | null
          item_type: string
          order_id: string
          organization_id: string
          quantity?: number
          unit_price?: number
          warranty_days?: number
        }
        Update: {
          cost?: number
          created_at?: string
          description?: string
          id?: string
          inventory_item_id?: string | null
          item_type?: string
          order_id?: string
          organization_id?: string
          quantity?: number
          unit_price?: number
          warranty_days?: number
        }
        Relationships: [
          {
            foreignKeyName: "service_order_items_inventory_item_id_fkey"
            columns: ["inventory_item_id"]
            isOneToOne: false
            referencedRelation: "inventory_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_order_items_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      service_orders: {
        Row: {
          apparent_issue: string | null
          assigned_to: string | null
          branch_id: string | null
          checklist: NonNullable<Json>
          completed_at: string | null
          created_at: string
          customer_id: string
          delivered_at: string | null
          device_id: string
          device_lock_type: string
          device_lock_value: string | null
          diagnosis: string | null
          discount: number
          estimated_at: string | null
          id: string
          order_number: number
          organization_id: string
          priority: Database["public"]["Enums"]["order_priority"]
          reported_issue: string
          status: Database["public"]["Enums"]["order_status"]
          subtotal: number
          technical_report: string | null
          terms: string | null
          total: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          apparent_issue?: string | null
          assigned_to?: string | null
          branch_id?: string | null
          checklist?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          customer_id: string
          delivered_at?: string | null
          device_id: string
          device_lock_type?: string
          device_lock_value?: string | null
          diagnosis?: string | null
          discount?: number
          estimated_at?: string | null
          id?: string
          order_number?: number
          organization_id: string
          priority?: Database["public"]["Enums"]["order_priority"]
          reported_issue: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          technical_report?: string | null
          terms?: string | null
          total?: never
          updated_at?: string
        }
        Update: {
          apparent_issue?: string | null
          assigned_to?: string | null
          branch_id?: string | null
          checklist?: NonNullable<Json>
          completed_at?: string | null
          created_at?: string
          customer_id?: string
          delivered_at?: string | null
          device_id?: string
          device_lock_type?: string
          device_lock_value?: string | null
          diagnosis?: string | null
          discount?: number
          estimated_at?: string | null
          id?: string
          order_number?: number
          organization_id?: string
          priority?: Database["public"]["Enums"]["order_priority"]
          reported_issue?: string
          status?: Database["public"]["Enums"]["order_status"]
          subtotal?: number
          technical_report?: string | null
          terms?: string | null
          total?: never
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "service_orders_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_branch_id_fkey"
            columns: ["branch_id"]
            isOneToOne: false
            referencedRelation: "branches"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_device_id_fkey"
            columns: ["device_id"]
            isOneToOne: false
            referencedRelation: "devices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "service_orders_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_checkouts: {
        Row: {
          created_at: string
          environment: string
          expires_at: string
          gateway_session_id: string | null
          id: string
          organization_id: string
          paddle_transaction_id: string | null
          price_id: string
          status: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          environment: string
          expires_at?: string
          gateway_session_id?: string | null
          id?: string
          organization_id: string
          paddle_transaction_id?: string | null
          price_id: string
          status?: string
          user_id: string
        }
        Update: {
          created_at?: string
          environment?: string
          expires_at?: string
          gateway_session_id?: string | null
          id?: string
          organization_id?: string
          paddle_transaction_id?: string | null
          price_id?: string
          status?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscription_checkouts_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscription_checkouts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_payment_events: {
        Row: {
          environment: string
          event_id: string
          occurred_at: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          environment: string
          event_id: string
          occurred_at: string
          processed_at?: string
        }
        Update: {
          environment?: string
          event_id?: string
          occurred_at?: string
          processed_at?: string
        }
        Relationships: []
      }
      subscriptions: {
        Row: {
          cancel_at_period_end: boolean
          created_at: string
          current_period_end: string | null
          current_period_start: string | null
          environment: string
          first_failed_at: string | null
          gateway_customer_id: string | null
          gateway_subscription_id: string | null
          id: string
          last_event_at: string | null
          organization_id: string
          paddle_customer_id: string | null
          paddle_subscription_id: string | null
          payment_confirmed_at: string | null
          price_id: string
          product_id: string
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          first_failed_at?: string | null
          gateway_customer_id?: string | null
          gateway_subscription_id?: string | null
          id?: string
          last_event_at?: string | null
          organization_id: string
          paddle_customer_id?: string | null
          paddle_subscription_id?: string | null
          payment_confirmed_at?: string | null
          price_id: string
          product_id: string
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean
          created_at?: string
          current_period_end?: string | null
          current_period_start?: string | null
          environment?: string
          first_failed_at?: string | null
          gateway_customer_id?: string | null
          gateway_subscription_id?: string | null
          id?: string
          last_event_at?: string | null
          organization_id?: string
          paddle_customer_id?: string | null
          paddle_subscription_id?: string | null
          payment_confirmed_at?: string | null
          price_id?: string
          product_id?: string
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "subscriptions_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "subscriptions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      system_announcements: {
        Row: {
          active: boolean
          created_at: string
          created_by: string | null
          id: string
          message: string
          title: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          message: string
          title: string
        }
        Update: {
          active?: boolean
          created_at?: string
          created_by?: string | null
          id?: string
          message?: string
          title?: string
        }
        Relationships: []
      }
      warranties: {
        Row: {
          code: string
          coverage: string | null
          created_at: string
          expires_at: string
          id: string
          order_id: string
          order_number: number | null
          organization_id: string
          sent_at: string | null
          starts_at: string
          status: string
          terms: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          code?: string
          coverage?: string | null
          created_at?: string
          expires_at: string
          id?: string
          order_id: string
          order_number?: number | null
          organization_id: string
          sent_at?: string | null
          starts_at?: string
          status?: string
          terms?: string | null
          updated_at?: string
        }
        Update: {
          code?: string
          coverage?: string | null
          created_at?: string
          expires_at?: string
          id?: string
          order_id?: string
          order_number?: number | null
          organization_id?: string
          sent_at?: string | null
          starts_at?: string
          status?: string
          terms?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "warranties_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "service_orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "warranties_organization_id_fkey"
            columns: ["organization_id"]
            isOneToOne: false
            referencedRelation: "organizations"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      claim_public_purchase_provisioning: {
        Args: { _id: string }
        Returns: boolean
      }
      complete_public_purchase: { Args: { _id: string }; Returns: boolean }
      consume_inventory_item: {
        Args: {
          _inventory_item_id: string
          _order_id: string
          _quantity: number
          _unit_price: number
          _warranty_days?: number
        }
        Returns: {
          cost: number
          created_at: string
          description: string
          id: string
          inventory_item_id: string | null
          item_type: string
          order_id: string
          organization_id: string
          quantity: number
          unit_price: number
          warranty_days: number
        }
        SetofOptions: {
          from: "*"
          to: "service_order_items"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_inventory_item: {
        Args: {
          _branch_id: string
          _category: string
          _cost: number
          _location: string
          _minimum_quantity: number
          _name: string
          _organization_id: string
          _price: number
          _quantity: number
          _sku: string
          _supplier: string
        }
        Returns: {
          active: boolean
          branch_id: string | null
          brand: string | null
          category: string | null
          cost: number
          created_at: string
          id: string
          item_type: string
          location: string | null
          minimum_quantity: number
          model: string | null
          name: string
          organization_id: string
          part_type: string | null
          price: number
          quality: string | null
          quantity: number
          sku: string | null
          supplier: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "inventory_items"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_order_quote: {
        Args: { _order_id: string }
        Returns: {
          amount: number
          company_name: string
          created_at: string
          decided_at: string | null
          description: string
          device: string
          expires_at: string
          id: string
          order_id: string
          order_number: number
          organization_id: string
          status: string
          token: string
        }
        SetofOptions: {
          from: "*"
          to: "order_quotes"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_order_tracking_link: {
        Args: { _order_id: string }
        Returns: string
      }
      create_pos_sale: {
        Args: {
          _customer_id: string
          _department: string
          _discount: number
          _items: Json
          _notes: string
          _organization_id: string
          _payment_method: string
          _sale_type: string
        }
        Returns: {
          created_at: string
          created_by: string | null
          customer_id: string | null
          department: string
          discount: number
          id: string
          notes: string | null
          number: number
          organization_id: string
          payment_method: string | null
          service_order_id: string | null
          sold_at: string
          subtotal: number
          total: number
          type: string
        }
        SetofOptions: {
          from: "*"
          to: "sales"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      create_pos_sale_compat: {
        Args: {
          _customer_id: string
          _department: string
          _discount: number
          _items: Json
          _notes: string
          _organization_id: string
          _payment_method: string
          _sale_type: string
        }
        Returns: string
      }
      decide_order_quote: {
        Args: { _decision: string; _token: string }
        Returns: Json
      }
      delete_sale_record: { Args: { _sale_id: string }; Returns: boolean }
      edit_service_order: {
        Args: { _changes: Json; _order_id: string }
        Returns: Json
      }
      ensure_user_organization: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      initialize_public_purchase_identity: {
        Args: { _id: string; _user_id: string }
        Returns: string
      }
      is_org_member: { Args: { _organization_id: string }; Returns: boolean }
      is_platform_owner: { Args: Record<PropertyKey, never>; Returns: boolean }
      issue_service_order_warranty: {
        Args: {
          _coverage: string
          _expires_at: string
          _order_id: string
          _organization_id: string
          _starts_at: string
          _terms?: string
        }
        Returns: Json
      }
      move_inventory: {
        Args: {
          _inventory_item_id: string
          _movement_type: string
          _notes?: string
          _quantity: number
          _unit_cost?: number
        }
        Returns: {
          active: boolean
          branch_id: string | null
          brand: string | null
          category: string | null
          cost: number
          created_at: string
          id: string
          item_type: string
          location: string | null
          minimum_quantity: number
          model: string | null
          name: string
          organization_id: string
          part_type: string | null
          price: number
          quality: string | null
          quantity: number
          sku: string | null
          supplier: string | null
          updated_at: string
        }
        SetofOptions: {
          from: "*"
          to: "inventory_items"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      organization_has_write_access: {
        Args: { _org: string }
        Returns: boolean
      }
      process_hotmart_event: {
        Args: {
          _email: string
          _event: string
          _event_id: string
          _occurred_at: string
          _price_id: string
          _subscriber_code: string
        }
        Returns: string
      }
      process_subscription_payment: {
        Args: {
          _environment: string
          _event_id: string
          _event_type: string
          _occurred_at: string
          _payload: Json
        }
        Returns: undefined
      }
      public_purchase_owned_user: { Args: { _id: string }; Returns: string }
      read_order_quote: { Args: { _token: string }; Returns: Json }
      read_order_tracking: { Args: { _token: string }; Returns: Json }
      record_public_purchase_payment: {
        Args: {
          _environment: string
          _id: string
          _paid_at: string
          _payload: Json
          _price_id: string
          _session_id: string
        }
        Returns: {
          activated_at: string | null
          activation_expires_at: string | null
          activation_token_hash: string | null
          browser_token_hash: string
          company_name: string
          created_at: string
          document: string
          email: string
          environment: string
          expires_at: string
          full_name: string
          gateway_session_id: string | null
          id: string
          invite_token_hash: string | null
          last_event_at: string | null
          organization_id: string | null
          paid_at: string | null
          paid_payload: Json | null
          price_id: string
          provisioning_until: string | null
          status: string
          user_id: string | null
        }
        SetofOptions: {
          from: "*"
          to: "public_subscription_purchases"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      registration_email_exists: { Args: { _email: string }; Returns: boolean }
      reserve_subscription_checkout: {
        Args: {
          _environment: string
          _organization_id: string
          _price_id: string
          _user_id: string
        }
        Returns: {
          created_at: string
          environment: string
          expires_at: string
          gateway_session_id: string | null
          id: string
          organization_id: string
          paddle_transaction_id: string | null
          price_id: string
          status: string
          user_id: string
        }
        SetofOptions: {
          from: "*"
          to: "subscription_checkouts"
          isOneToOne: true
          isSetofReturn: false
        }
      }
      revoke_public_purchase: {
        Args: { _id: string; _occurred_at: string }
        Returns: undefined
      }
      subscription_allows_write: {
        Args: {
          _first_failed_at: string
          _now: string
          _period_end: string
          _status: string
        }
        Returns: boolean
      }
      sync_sale_income: {
        Args: {
          _amount: number
          _department: string
          _description: string
          _organization_id: string
          _payment_method: string
          _sale_id: string
        }
        Returns: undefined
      }
      update_inventory_item_metadata: {
        Args: {
          _brand: string
          _inventory_item_id: string
          _item_type: string
          _model: string
          _organization_id: string
          _part_type: string
          _quality: string
        }
        Returns: boolean
      }
      update_sale_record: {
        Args: {
          _notes: string
          _payment_method: string
          _sale_id: string
          _total: number
        }
        Returns: boolean
      }
      username_available: { Args: { _username: string }; Returns: boolean }
      valid_registration_document: {
        Args: { _value: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "owner" | "admin" | "attendant" | "technician" | "finance"
      financial_status: "pending" | "paid" | "overdue" | "cancelled"
      financial_type: "income" | "expense"
      order_priority: "low" | "normal" | "high" | "urgent"
      order_status:
        | "received"
        | "triage"
        | "diagnosis"
        | "quote"
        | "awaiting_approval"
        | "approved"
        | "waiting_parts"
        | "repair"
        | "testing"
        | "ready"
        | "delivered"
        | "cancelled"
        | "no_repair"
        | "warranty_return"
        | "in_progress"
        | "completed"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["owner", "admin", "attendant", "technician", "finance"],
      financial_status: ["pending", "paid", "overdue", "cancelled"],
      financial_type: ["income", "expense"],
      order_priority: ["low", "normal", "high", "urgent"],
      order_status: [
        "received",
        "triage",
        "diagnosis",
        "quote",
        "awaiting_approval",
        "approved",
        "waiting_parts",
        "repair",
        "testing",
        "ready",
        "delivered",
        "cancelled",
        "no_repair",
        "warranty_return",
        "in_progress",
        "completed",
      ],
    },
  },
} as const

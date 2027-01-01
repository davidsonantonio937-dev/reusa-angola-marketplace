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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      account_controls: {
        Row: {
          buying_limited: boolean
          chat_limited: boolean
          reason: string
          selling_limited: boolean
          status: string
          suspended_until: string | null
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          buying_limited?: boolean
          chat_limited?: boolean
          reason?: string
          selling_limited?: boolean
          status?: string
          suspended_until?: string | null
          updated_at?: string
          user_id: string
        }
        Update: {
          buying_limited?: boolean
          chat_limited?: boolean
          reason?: string
          selling_limited?: boolean
          status?: string
          suspended_until?: string | null
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "account_controls_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      admin_permissions: {
        Row: {
          areas: string[]
          principal: boolean
          user_id: string
        }
        ComputedFields: never
        Insert: {
          areas?: string[]
          principal?: boolean
          user_id: string
        }
        Update: {
          areas?: string[]
          principal?: boolean
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "admin_permissions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      administrative_measures: {
        Row: {
          action: string
          applied_at: string | null
          approved_by: string | null
          created_at: string
          expires_at: string | null
          id: string
          proposed_by: string
          reason: string
          status: string
          target_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          applied_at?: string | null
          approved_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          proposed_by: string
          reason: string
          status?: string
          target_id: string
        }
        Update: {
          action?: string
          applied_at?: string | null
          approved_by?: string | null
          created_at?: string
          expires_at?: string | null
          id?: string
          proposed_by?: string
          reason?: string
          status?: string
          target_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "administrative_measures_approved_by_fkey"
            columns: ["approved_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "administrative_measures_proposed_by_fkey"
            columns: ["proposed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "administrative_measures_target_id_fkey"
            columns: ["target_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_events: {
        Row: {
          action: string
          actor_id: string | null
          created_at: string
          details: NonNullable<Json>
          id: string
          reason: string
          target_id: string | null
        }
        ComputedFields: never
        Insert: {
          action: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          reason: string
          target_id?: string | null
        }
        Update: {
          action?: string
          actor_id?: string | null
          created_at?: string
          details?: NonNullable<Json>
          id?: string
          reason?: string
          target_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audit_events_actor_id_fkey"
            columns: ["actor_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      conversations: {
        Row: {
          buyer_id: string
          created_at: string
          id: string
          listing_id: string
          offered_price_kz: number | null
          seller_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string
          id?: string
          listing_id: string
          offered_price_kz?: number | null
          seller_id: string
          status?: string
        }
        Update: {
          buyer_id?: string
          created_at?: string
          id?: string
          listing_id?: string
          offered_price_kz?: number | null
          seller_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "conversations_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "conversations_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      listings: {
        Row: {
          category: string
          created_at: string
          description: string
          id: string
          image_paths: string[]
          image_urls: string[]
          item_condition: string
          municipality: string
          neighborhood: string
          passport_code: string | null
          price_kz: number
          province: string
          risk_level: string
          seller_display_name: string
          seller_id: string
          serial_number: string | null
          status: string
          title: string
          video_path: string | null
          video_url: string | null
          views: number
        }
        ComputedFields: never
        Insert: {
          category: string
          created_at?: string
          description: string
          id?: string
          image_paths?: string[]
          image_urls?: string[]
          item_condition: string
          municipality?: string
          neighborhood?: string
          passport_code?: string | null
          price_kz: number
          province: string
          risk_level?: string
          seller_display_name?: string
          seller_id: string
          serial_number?: string | null
          status?: string
          title: string
          video_path?: string | null
          video_url?: string | null
          views?: number
        }
        Update: {
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_paths?: string[]
          image_urls?: string[]
          item_condition?: string
          municipality?: string
          neighborhood?: string
          passport_code?: string | null
          price_kz?: number
          province?: string
          risk_level?: string
          seller_display_name?: string
          seller_id?: string
          serial_number?: string | null
          status?: string
          title?: string
          video_path?: string | null
          video_url?: string | null
          views?: number
        }
        Relationships: [
          {
            foreignKeyName: "listings_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      marketplace_settings: {
        Row: {
          key: string
          updated_at: string
          updated_by: string | null
          value: number
        }
        ComputedFields: never
        Insert: {
          key: string
          updated_at?: string
          updated_by?: string | null
          value: number
        }
        Update: {
          key?: string
          updated_at?: string
          updated_by?: string | null
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "marketplace_settings_updated_by_fkey"
            columns: ["updated_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          attachment_url: string | null
          body: string
          conversation_id: string
          created_at: string
          id: string
          sender_id: string
        }
        ComputedFields: never
        Insert: {
          attachment_url?: string | null
          body: string
          conversation_id: string
          created_at?: string
          id?: string
          sender_id: string
        }
        Update: {
          attachment_url?: string | null
          body?: string
          conversation_id?: string
          created_at?: string
          id?: string
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          body: string
          created_at: string
          id: string
          is_read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          id?: string
          is_read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          id?: string
          is_read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          buyer_id: string
          created_at: string
          delivered_at: string | null
          dispute_reason: string | null
          failed_code_attempts: number
          id: string
          listing_id: string
          operation_reference: string | null
          payment_method: string
          platform_fee_kz: number
          product_price_kz: number
          receipt_url: string | null
          release_code_expires_at: string | null
          release_code_hash: string | null
          released_at: string | null
          seller_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          buyer_id: string
          created_at?: string
          delivered_at?: string | null
          dispute_reason?: string | null
          failed_code_attempts?: number
          id?: string
          listing_id: string
          operation_reference?: string | null
          payment_method: string
          platform_fee_kz?: number
          product_price_kz: number
          receipt_url?: string | null
          release_code_expires_at?: string | null
          release_code_hash?: string | null
          released_at?: string | null
          seller_id: string
          status?: string
        }
        Update: {
          buyer_id?: string
          created_at?: string
          delivered_at?: string | null
          dispute_reason?: string | null
          failed_code_attempts?: number
          id?: string
          listing_id?: string
          operation_reference?: string | null
          payment_method?: string
          platform_fee_kz?: number
          product_price_kz?: number
          receipt_url?: string | null
          release_code_expires_at?: string | null
          release_code_hash?: string | null
          released_at?: string | null
          seller_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_buyer_id_fkey"
            columns: ["buyer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_seller_id_fkey"
            columns: ["seller_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      passports: {
        Row: {
          complaint_count: number
          created_at: string
          id: string
          listing_id: string
          owner_history: NonNullable<Json>
          passport_code: string
          photo_path: string | null
          photo_url: string
          serial_number: string | null
          submitted_by: string
          verification_status: string
          video_path: string | null
          video_url: string
        }
        ComputedFields: never
        Insert: {
          complaint_count?: number
          created_at?: string
          id?: string
          listing_id: string
          owner_history?: NonNullable<Json>
          passport_code: string
          photo_path?: string | null
          photo_url: string
          serial_number?: string | null
          submitted_by: string
          verification_status?: string
          video_path?: string | null
          video_url: string
        }
        Update: {
          complaint_count?: number
          created_at?: string
          id?: string
          listing_id?: string
          owner_history?: NonNullable<Json>
          passport_code?: string
          photo_path?: string | null
          photo_url?: string
          serial_number?: string | null
          submitted_by?: string
          verification_status?: string
          video_path?: string | null
          video_url?: string
        }
        Relationships: [
          {
            foreignKeyName: "passports_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "passports_submitted_by_fkey"
            columns: ["submitted_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          account_type: string
          created_at: string
          full_name: string
          id: string
          identity_verified: boolean
          municipality: string
          phone: string
          province: string
          seller_kind: string | null
        }
        ComputedFields: never
        Insert: {
          account_type?: string
          created_at?: string
          full_name: string
          id: string
          identity_verified?: boolean
          municipality?: string
          phone: string
          province: string
          seller_kind?: string | null
        }
        Update: {
          account_type?: string
          created_at?: string
          full_name?: string
          id?: string
          identity_verified?: boolean
          municipality?: string
          phone?: string
          province?: string
          seller_kind?: string | null
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          description: string
          evidence_url: string | null
          id: string
          listing_id: string | null
          reason: string
          reported_user_id: string | null
          reporter_id: string
          status: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description: string
          evidence_url?: string | null
          id?: string
          listing_id?: string | null
          reason: string
          reported_user_id?: string | null
          reporter_id: string
          status?: string
        }
        Update: {
          created_at?: string
          description?: string
          evidence_url?: string | null
          id?: string
          listing_id?: string | null
          reason?: string
          reported_user_id?: string | null
          reporter_id?: string
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_listing_id_fkey"
            columns: ["listing_id"]
            isOneToOne: false
            referencedRelation: "listings"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reported_user_id_fkey"
            columns: ["reported_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      reviews: {
        Row: {
          comment: string
          created_at: string
          id: string
          order_id: string
          rating: number
          reviewee_id: string
          reviewer_id: string
        }
        ComputedFields: never
        Insert: {
          comment: string
          created_at?: string
          id?: string
          order_id: string
          rating: number
          reviewee_id: string
          reviewer_id: string
        }
        Update: {
          comment?: string
          created_at?: string
          id?: string
          order_id?: string
          rating?: number
          reviewee_id?: string
          reviewer_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "reviews_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewee_id_fkey"
            columns: ["reviewee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reviews_reviewer_id_fkey"
            columns: ["reviewer_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      support_requests: {
        Row: {
          answered_by: string | null
          created_at: string
          description: string
          id: string
          related_measure: string | null
          response: string
          status: string
          subject: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answered_by?: string | null
          created_at?: string
          description: string
          id?: string
          related_measure?: string | null
          response?: string
          status?: string
          subject: string
          updated_at?: string
          user_id: string
        }
        Update: {
          answered_by?: string | null
          created_at?: string
          description?: string
          id?: string
          related_measure?: string | null
          response?: string
          status?: string
          subject?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "support_requests_answered_by_fkey"
            columns: ["answered_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_requests_related_measure_fkey"
            columns: ["related_measure"]
            isOneToOne: false
            referencedRelation: "administrative_measures"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "support_requests_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: string
          user_id: string
        }
        Update: {
          id?: string
          role?: string
          user_id?: string
        }
        Relationships: []
      }
      verification_drafts: {
        Row: {
          payload: NonNullable<Json>
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          payload?: NonNullable<Json>
          updated_at?: string
          user_id: string
        }
        Update: {
          payload?: NonNullable<Json>
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "verification_drafts_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      verification_submissions: {
        Row: {
          back_path: string
          birth_date: string
          consent: boolean
          created_at: string
          document_number: string
          expiry_date: string
          front_path: string
          full_name: string
          id: string
          phone: string
          reason: string
          reviewed_by: string | null
          selfie_path: string
          simulation: boolean
          status: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          back_path: string
          birth_date: string
          consent?: boolean
          created_at?: string
          document_number: string
          expiry_date: string
          front_path: string
          full_name: string
          id?: string
          phone: string
          reason?: string
          reviewed_by?: string | null
          selfie_path: string
          simulation?: boolean
          status?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          back_path?: string
          birth_date?: string
          consent?: boolean
          created_at?: string
          document_number?: string
          expiry_date?: string
          front_path?: string
          full_name?: string
          id?: string
          phone?: string
          reason?: string
          reviewed_by?: string | null
          selfie_path?: string
          simulation?: boolean
          status?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "verification_submissions_reviewed_by_fkey"
            columns: ["reviewed_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "verification_submissions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      activate_marketplace_profile: {
        Args: { requested_role: string }
        Returns: undefined
      }
      admin_answer_support: {
        Args: { answer: string; request_id: string }
        Returns: undefined
      }
      admin_apply_measure: {
        Args: {
          measure_action: string
          measure_reason: string
          second_approval?: string
          target: string
          until_time?: string
        }
        Returns: string
      }
      admin_grant_access: {
        Args: {
          allowed_areas: string[]
          make_principal?: boolean
          target: string
        }
        Returns: undefined
      }
      admin_moderate_listing: {
        Args: { listing: string; moderation_reason: string; new_status: string }
        Returns: undefined
      }
      admin_review_verification: {
        Args: { decision: string; review_reason: string; submission: string }
        Returns: undefined
      }
      admin_save_setting: {
        Args: {
          change_reason: string
          setting_key: string
          setting_value: number
        }
        Returns: undefined
      }
      admin_user_file: { Args: { target: string }; Returns: Json }
      admin_workspace: {
        Args: { area: string; page_number?: number; search_text?: string }
        Returns: Json
      }
      can_admin: { Args: { area: string }; Returns: boolean }
      has_role: { Args: { _role: string; _user_id: string }; Returns: boolean }
      marketplace_access: { Args: { scope: string }; Returns: boolean }
      settle_vault_order: {
        Args: {
          _action: string
          _code?: string
          _order_id: string
          _release_hash?: string
        }
        Returns: Json
      }
      submit_product_passport: {
        Args: {
          code: string
          photo: string
          photo_storage_path: string
          product_listing: string
          serial: string
          video: string
          video_storage_path: string
        }
        Returns: undefined
      }
    }
    Enums: {
      [_ in never]: never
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
    Enums: {},
  },
} as const

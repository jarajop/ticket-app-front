// event.model.ts
export interface EventInterface {
  id: number;
  name: string;
  description: string;
  event_cat: string;
  lieux: string;
  start_date: string;
  end_date: string;
  min_price: number;
  is_free: boolean;
  is_online: boolean;
  img_prinicipal_url: string;
  owner_name: string;
  owner_email: string;
  owner_tel: string;
  created_at: string;
}
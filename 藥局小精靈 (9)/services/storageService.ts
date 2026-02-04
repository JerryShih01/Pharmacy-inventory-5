import { supabase } from '../lib/supabaseClient';
import { DrugRequest, ShortageItem } from '../types';

// Map database column names to our typescript interface
// Supabase returns 'created_at' as an ISO string, we convert it to number timestamp for the app
const mapRequestFromDB = (row: any): DrugRequest => ({
  id: row.id,
  drugInfo: row.drug_info,
  quantity: row.quantity,
  reason: row.reason,
  specificReason: row.specific_reason,
  timestamp: new Date(row.created_at).getTime(),
  status: row.status,
  reply: row.reply
});

const mapShortageFromDB = (row: any): ShortageItem => ({
  id: row.id,
  drugInfo: row.drug_info,
  addedAt: new Date(row.created_at).getTime()
});

export const getRequests = async (): Promise<DrugRequest[]> => {
  const { data, error } = await supabase
    .from('requests')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching requests:', error);
    return [];
  }
  return data.map(mapRequestFromDB);
};

export const saveRequest = async (request: DrugRequest): Promise<void> => {
  const { error } = await supabase
    .from('requests')
    .insert({
      id: request.id,
      drug_info: request.drugInfo,
      quantity: request.quantity,
      reason: request.reason,
      specific_reason: request.specificReason,
      status: request.status,
      created_at: new Date(request.timestamp).toISOString() // Send ISO string to DB
    });

  if (error) console.error('Error saving request:', error);
};

export const updateRequest = async (updatedRequest: DrugRequest): Promise<void> => {
  const { error } = await supabase
    .from('requests')
    .update({
      status: updatedRequest.status,
      reply: updatedRequest.reply
    })
    .eq('id', updatedRequest.id);

  if (error) console.error('Error updating request:', error);
};

export const getShortages = async (): Promise<ShortageItem[]> => {
  const { data, error } = await supabase
    .from('shortages')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching shortages:', error);
    return [];
  }
  return data.map(mapShortageFromDB);
};

export const addShortage = async (item: ShortageItem): Promise<void> => {
  // Check duplicate first
  const { data } = await supabase
    .from('shortages')
    .select('id')
    .eq('drug_info', item.drugInfo)
    .single();

  if (data) return; // Already exists

  const { error } = await supabase
    .from('shortages')
    .insert({
      id: item.id,
      drug_info: item.drugInfo,
      created_at: new Date(item.addedAt).toISOString()
    });

  if (error) console.error('Error adding shortage:', error);
};

export const removeShortage = async (id: string): Promise<void> => {
  const { error } = await supabase
    .from('shortages')
    .delete()
    .eq('id', id);

  if (error) console.error('Error removing shortage:', error);
};

// Note: This function now needs to be async, which requires a logic change in the form
// However, checking shortage on every keystroke via DB is expensive.
// We will fetch the full shortage list once on load or submit, instead of checking one by one strictly.
// For this app, we will fetch all shortages first and check locally.
export const fetchShortagesList = async (): Promise<string[]> => {
    const list = await getShortages();
    return list.map(i => i.drugInfo);
};
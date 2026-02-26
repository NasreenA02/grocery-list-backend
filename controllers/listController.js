const supabase = require("../config/supabaseClient");

exports.createList = async (req, res) => {
  const { title, budget_limit } = req.body;
  const user_id = req.user.id;

  const { data, error } = await supabase
    .from("grocery_lists")
    .insert([{ title, user_id, budget_limit }])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.getLists = async (req, res) => {
  const user_id = req.user.id;

  const { data, error } = await supabase
    .from("grocery_lists")
    .select("*")
    .eq("user_id", user_id);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.updateList = async (req, res) => {
  const { id } = req.params;
  const { total_estimated_cost, budget_limit } = req.body;

  const { data, error } = await supabase
    .from("grocery_lists")
    .update({ total_estimated_cost, budget_limit })
    .eq("id", id)
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.deleteList = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("grocery_lists")
    .delete()
    .eq("id", id);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "List deleted successfully" });
};
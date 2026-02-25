const supabase = require("../config/supabaseClient");

exports.createList = async (req, res) => {
  const { title } = req.body;

  const { data, error } = await supabase
    .from("grocery_lists")
    .insert([{ title, user_id: req.user.id }])
    .select();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

exports.getLists = async (req, res) => {
  const { data, error } = await supabase
    .from("grocery_lists")
    .select("*")
    .eq("user_id", req.user.id);

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

exports.deleteList = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("grocery_lists")
    .delete()
    .eq("id", id)
    .eq("user_id", req.user.id);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "List deleted" });
};
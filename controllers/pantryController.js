const supabase = require("../config/supabaseClient");

exports.getPantryItems = async (req, res) => {
  const userId = req.user.id;

  const { data, error } = await supabase
    .from("pantry_items")
    .select("*")
    .eq("user_id", userId);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
};

exports.addPantryItem = async (req, res) => {
  const { name, quantity, expiry_date } = req.body;
  const user_id = req.user.id;

  const { data, error } = await supabase
    .from("pantry_items")
    .insert([
      {
        name,
        quantity,
        expiry_date,
        user_id,
      },
    ])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.deletePantryItem = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("pantry_items")
    .delete()
    .eq("id", id);

  if (error) {
    return res.status(500).json({ error: error.message });
  }

  res.json({ message: "Item deleted" });
};
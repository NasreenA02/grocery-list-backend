const supabase = require("../config/supabaseClient");

exports.addItem = async (req, res) => {
  const { list_id, name, quantity, price, category } = req.body;

  const { data, error } = await supabase
    .from("grocery_items")
    .insert([
      { list_id, name, quantity, price, category }
    ])
    .select();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

exports.getItems = async (req, res) => {
  const { list_id } = req.params;

  const { data, error } = await supabase
    .from("grocery_items")
    .select("*")
    .eq("list_id", list_id);

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { purchased } = req.body;

  const { data, error } = await supabase
    .from("grocery_items")
    .update({ purchased })
    .eq("id", id)
    .select();

  if (error) return res.status(400).json({ error: error.message });

  res.json(data);
};

exports.deleteItem = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("grocery_items")
    .delete()
    .eq("id", id);

  if (error) return res.status(400).json({ error: error.message });

  res.json({ message: "Item deleted" });
};
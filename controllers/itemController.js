const supabase = require("../config/supabaseClient");

exports.addItem = async (req, res) => {
  const { name, price, list_id, category } = req.body;

  const { data, error } = await supabase
    .from("grocery_items")
    .insert([{ name, price, list_id, category }])
    .select();

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.getItems = async (req, res) => {
  const { list_id } = req.params;

  const { data, error } = await supabase
    .from("grocery_items")
    .select("*")
    .eq("list_id", list_id);

  if (error) return res.status(500).json({ error: error.message });

  res.json(data);
};

exports.updateItem = async (req, res) => {
  const { id } = req.params;
  const { purchased } = req.body;

  const { data: updatedItem, error } = await supabase
    .from("grocery_items")
    .update({ purchased })
    .eq("id", id)
    .select()
    .single();

  if (error) return res.status(500).json({ error: error.message });

  // 🔥 AUTO MOVE TO PANTRY
  if (purchased) {
    const { data: listData } = await supabase
      .from("grocery_lists")
      .select("user_id")
      .eq("id", updatedItem.list_id)
      .single();

    await supabase.from("pantry_items").insert([
      {
        user_id: listData.user_id,
        name: updatedItem.name,
        quantity: 1,
      },
    ]);
  }

  res.json(updatedItem);
};

exports.deleteItem = async (req, res) => {
  const { id } = req.params;

  const { error } = await supabase
    .from("grocery_items")
    .delete()
    .eq("id", id);

  if (error) return res.status(500).json({ error: error.message });

  res.json({ message: "Item deleted successfully" });
};
const {Category} = require('../models/Category')

exports.getCategory = async (req,res) => {
    try{
        const categories = await Category.find();
        res.status(200).json(categories);
    }catch(error){
        res.status(500).json({message:"Server error", error})
    }
};

exports.getCategoryById = async (req,res) => {
    try{
        const categories = await Category.findById(req.params.id);
        
        if(!categories) {
            return res.status(404).json({ message: 'Categories not found' });
        }
        res.status(200).json(categories);
    }catch (error) {
    console.error("Error fetching categoriess:", error.message);
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
}


exports.createCategories = async (req,res) => {
    try{
        const newCategory = new Category(req.body);
        const saveCategory =await newCategory.save();
        res.status(200).json(saveCategory)
    }catch(error){
        res.status(400).json({ message: "Invalid data", error })
    }
}

exports.updateCategory = async (req,res) =>{
    try{
        const updated = await Category.findByIdAndUpdate(req.params.id,req.body,{new:true});
         if(!updated) return res.status(400).json({message: "Category not found" });
         res.status(200).json(updated);
    }catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
}

exports.deleteCategory = async (req,res) => {
    try{
    const deleted = await Category.findByIdAndDelete(req.params.id);
     if (!deleted) return res.status(404).json({ message: "Course not found" });
     res.status(200).json({ message: "Category deleted successfully" });
    } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
}
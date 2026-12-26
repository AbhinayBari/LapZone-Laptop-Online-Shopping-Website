import Laptop from '../models/laptopModel.js';

export const createLaptop = async (req, res) => {
  try {
    const laptop = await Laptop.create(req.body);

    res.status(201).json({
      success: true,
      message: "Laptop added successfully",
      laptop,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update Laptop
export const updatedLaptop = async (req, res) => {
  try {
    const updatedLaptop = await Laptop.findByIdAndUpdate(
      req.params.id,
      req.body,
      {now: true}
    )
     if (!updatedLaptop){
        return res.status(404).json({
          success:false,
          message:"Laptop not found"
        });
      }
      res.status(200).json({
          success: true,
         message: "Laptop updated successfully",
          laptop: updatedLaptop
      });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

//delete laptops//

export const deleteLaptop = async (req, res) => {
  try {
    const deleteLaptop = await Laptop.findByIdAndDelete(req.params.id);
  
    if (!deleteLaptop) {
  return res.status(404).json({
    success: false,
    message: "Laptop not found"
  });
}
res.status(200).json({
  success: true,
  message: "Laptop deleted successfully",
  laptop: deleteLaptop
});

   } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

export const getAllLaptop = async (req, res)=>{
      try{
      const laptops = await Laptop.find();

      return res.status(200).json({
        success: true,
        laptops
      });
     
      }catch(error){
        return res.status(500).json({
            success:false,
            message:error.message
        });
      }

}

export const getLaptopById = async (req, res) => {
  try {
    const laptop = await Laptop.findById(req.params.id);

    if (!laptop) {
      return res.status(404).json({
        success: false,
        message: "Laptop not found",
      });
    }

    res.status(200).json({
      success: true,
      laptop,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export default getAllLaptop;
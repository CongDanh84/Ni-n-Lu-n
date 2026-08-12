const Menu = require("../models/menuItems")

const beverageService = async (beverageData) => {
    try {
        let result = await Menu.create(beverageData)
    return { EC: 0, EM: "Tạo món thành công", data: {
        name: result.name,
        price: result.price,
        description: result.description,
        image: result.image,
        category: result.category
    }}
    } catch (error) {
        console.log(error)
        return {
            EC:1,
            EM: "Lỗi server"
        }
    }
}

const getMenu = async () => {
    try {
        const menu = await Menu.find().sort({createdAt: -1});
    return {
        EC: 0,
        data: menu
    }
    } catch (error) {
        console.log(error)
        return {EC: -1, EM: 'Lỗi Server'}
    }
}

const getBeverage = async (id) => {
    try {
        const beverage = await Menu.findById(id)
    if(!beverage){
        return{
            EC: 1,
            EM: 'Không tìm thấy món'
        }
    }
    return {
        EC: 0,
        data: beverage
    }
    } catch (error) {
        console.log(error)
        return {EC: -1, EM: 'Lỗi Server'}
    }
}

const updateBeverageService = async (id, updateData) => {
    try {
        const result = await Menu.findByIdAndUpdate(
        id,
        updateData,
        {new: true}    
    );
    if(!result){
        return{
            EC: 1,
            EM: 'Không tìm thấy món'
        }
    }
    
    return {
        EC: 0,
        data: result
    }
    } catch (error) {
        console.log(error)
        return {EC: -1, EM: 'Lỗi Server'}
    }
}

const toggleDrinkServices = async(id) => {
    try {
        const result = await Menu.findById(id);
    if(!result){
        return {
            EC:1,
            EM: "Không tìm thấy món"
        }
    }
    result.isAvailable = !result.isAvailable
    await result.save();
    return {
        EC: 0,
        data: result
    }
    } catch (error) {
        console.log(error)
        return{
            EC: -1,
            EM: 'Lỗi Server'
        }
    }
}

const deleteBeverageService = async (id) => {
    try {
        const result = await Menu.findByIdAndDelete(id);
    if(!result){
        return {
            EC: 1,
            EM: 'Không tìm thấy món'
        }
    }
    return {
        EC: 0,
        EM: "Xoá món thành công"
    }
    } catch (error) {
        console.log(error);
        return {EC: -1, EM: 'Lỗi Server'}
    }
}

module.exports={
    beverageService, getMenu, getBeverage, updateBeverageService, toggleDrinkServices, deleteBeverageService
}

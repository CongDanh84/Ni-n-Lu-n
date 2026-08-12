const {beverageService, getMenu, getBeverage, updateBeverageService, toggleDrinkServices, deleteBeverageService} = require('../services/menuService')
const {getIO} = require('../socket.js')
const createBeverage = async (req, res) => {
    const result = req.body;
    const io= getIO();
    if(req.file){
        result.image = `/uploads/${req.file.filename}`
    }
    const data = await beverageService(result)
    io.emit('menu_created', {data: data.data})
    return res.status(200).json(data)
}

const handleMenu = async (req, res) => {
    const data = await getMenu()
    return res.status(200).json(data)
}

const handleBeverage = async (req, res) => {
    const {id} = req.params;
    const data = await getBeverage(id);
    return res.status(200).json(data)
}

const updateBeverage = async (req, res) => {
    const {id} = req.params;
    const result = req.body;
    const io= getIO();
    if(req.file){
        result.image = `/uploads/${req.file.filename}`
    }
    const data = await updateBeverageService(id, result)
    io.emit('menu_updated', data.data)
    return res.status(200).json(data)
}

const toggleDrinkAvailability = async (req, res) => {
    const io = getIO();
    const {id} = req.params;
    const data = await toggleDrinkServices(id);
    io.emit('menu_toggle', {
        _id: data.data._id,
        isAvailable: data.data.isAvailable,
        name: data.data.name
    })
    return res.status(200).json(data)
}

const deleteBeverage = async (req, res) => {
    const io = getIO();
    const {id} = req.params;
    const data = await deleteBeverageService(id);
    io.emit('menu_deleted', {
        _id: id
    })
    return res.status(200).json(data)
}

module.exports = {
    createBeverage, handleMenu, handleBeverage, updateBeverage, toggleDrinkAvailability, deleteBeverage
}
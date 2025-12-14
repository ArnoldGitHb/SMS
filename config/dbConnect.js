const mongoose = require('mongoose');
const dbConnect = async()=>{
    try{
        await mongoose.connect('url')
        console.log('DB Connected Successfully');   
    } catch(error){
        console.log("DB Connection Unsuccessful", error.message );
    }

};
dbConnect();
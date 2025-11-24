const mongoose=reuqire('mongoose');

const PostSchema=new mongoose.Schema({
    content:{
        type:String,
        required:true,
    },
    author:{
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    createdAt: {
        type: Date
    }
});

module.exports=mongoose.model('Post',PostSchema);
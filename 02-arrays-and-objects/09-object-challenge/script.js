const library=[{
  title:'Moring Miracle',
  author:'Demo',
  status:{
    own:true,
    reading:false,
    read:false,
  }
},
{
  title:'second book',
  author:'second Demo',
  status:{
    own:true,
    reading:false,
    read:false,
  }
},
{
title:'third book',
  author:'third Demo',
  status:{
    own:true,
    reading:false,
    read:false,
  }
}
]

library[0].status.read=true;
library[1].status.read=true;
library[2].status.read=true;


const {
  title:firstBook
}=library[0];

const libraryJSON=JSON.stringify(library);
console.log(libraryJSON);
//1.Promisified version of setTimeout
function delay(ms) {
  return new Promise((resolve,reject)=>{
    setTimeout(()=>{
        resolve(`Waited for ${ms} milliseconds`)
    },ms)
  });
  };

  //2. Promified version of setInterval
  function interval(ms) {
    return new Promise((res,rej)=>{
        setInterval(()=>{
            res(`Interval of ${ms} milliseconds`)
        },ms)
    });
  };


 //3. Promisified version of fetch
 function fetchData(url) {
    return new Promise((resolve,reject)=>{
        fetch(url)
        .then((response)=>{
            resolve(response.json())
        })
        .catch((err)=>{
            reject(err)
        })
    });
 };

 //4.Promisified version of fs.readFile
 const fs=require('fs');
 function readFilePromise(fileName,encoding){
    return new Promise((resolve,reject)=>{
        fs.readFile(fileName,encoding,(err,data)=>{
            if(err){
                reject(err);
                return;
            }
            resolve(data);
        })
    })
 }
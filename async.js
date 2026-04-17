const paymentSuccess = false;
const marks= 90;

function enroll(){
    console.log("Course enrollment is in progress.");

    const promise = new Promise(function(resolve, reject){
        setTimeout(function(){
            if (paymentSuccess) {
                resolve();
            } else {
                    reject('Payment Failed');
                };
            }, 2000);
         
    });
    
    return promise;
};

function progress(){
     console.log('Course On progress...');

     const promise = new Promise(function(resolve, reject){
        setTimeout(function(){
                if (marks>=80){
                    resolve(); 
                    } else{
                        reject('You could not get enough marks for certificate');
                    }
                
        }, 2000)};

      return promise;
     )};


function getCertificate(){
    console.log('preparing your Certificate');

    const promise = new Promise(function(resolve, reject)){
            setTimeout(function()){
                    resolve('Congrates, You Got the Certificate!');
            }, 2000;
    };
        return promise;
};

async function Course(){
    try{
            await enroll();
            await progress();
            const txt = await getCertificate();

        console.log(txt);
    }
    catch(err){
        console.log(err);

    }
};
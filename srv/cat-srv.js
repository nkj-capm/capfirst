module.exports = cds.service.impl( async function () {

    // step 1 : Get the object from Odata entites
       const{ EmployeeService , PurchaseOrderService} = this.entities ;

    // Step 2.a : Define generic handler for prechecks
         this.before('UPDATE', EmployeeService, (request, response) => {
        console.log(request.data.salaryAmount);
        if(parseFloat(request.data.salaryAmount) >= 200){
            request.error(500, "Please get the approval from your line manager");
        }
    })   

        // Step 2.b : Define generic handler for prechecks
         this.before('INSERT', EmployeeService, (request, response) => {
        console.log(request.data.salaryAmount);
        if(parseFloat(request.data.salaryAmount) >= 200){
            request.error(500, "Please get the approval from your line manager");
        }
    })  
  
        this.on('createEmployee', async(request, response) => {
        const dataset = request.data;
        let returninfo = await cds.tx(request).run([
            INSERT.into(EmployeeService).entries(dataset)
        ]).then((resolve, reject)=>{
            if(typeof(resolve) != undefined) {
                return request.data;
            } else {
                request.error(500, "Error in the creation of employee");
            }
        }).catch(err => {
            request.error(500,"There is an error "+err.toString());
        })
        return returninfo;
    })
    

  this.on('discountOnPrice', async(request, response) => {
 try{
    // Get ID on which action to perfrom 
     const ID = request.params[0];
     //const { discount } = request.data;

     // Declare transaction package 
      const tx = cds.tx(request);

      //CDS query langauge to communicate to DB :
     await tx.update(PurchaseOrderService).with({
         GROSS_AMOUNT : { '-=' : 100 }
     }).where(ID);
   } catch (error) { 
         return "Error :"  + err.toString();
         }  
  })

    this.on('largestOrder', async(request, response) => {
        try {
           const tx = cds.tx(request);

           const response = await tx.read(PurchaseOrderService).orderBy({
                GROSS_AMOUNT : 'desc'
           }).limit(5);

           return response ;
        } catch (error) {
            return "Error : " + error.toString();
        }
    })

    this.on('smallestOrder', async(request, response) => {
        try {
           const tx = cds.tx(request);

           const response = await tx.read(PurchaseOrderService).orderBy({
                GROSS_AMOUNT : 'asc'
           }).limit(5);

           return response ;
        } catch (error) {
            return "Error : " + error.toString();
        }
    })


})



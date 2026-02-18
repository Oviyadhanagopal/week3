export default function useForm(initialValues){
const [values, setValues] =useState(initialValues)
     var s;
     function handle(e){
       e.preventDefault();
       if(e.target.name==="checkbox")
       { s= e.target.checked}
       else { s= e.target.value} 
       setValues({...values,[e.target.name]:s})
   }
   return([values,(e)=>{handle(e)}])
   }
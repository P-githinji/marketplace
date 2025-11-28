import { useNavigate} from "react-router-dom"

function Category(){
 const navigate= useNavigate()

 const handleCategoryChange = (e) => {
    const value = e.target.value;
    if(value){
        navigate(value)
    }
 }



    return(<>
<div className="container">
      <div className="row justify-content-center">
        <div className="col-md-6 col-lg-4">
          <div className="category-section mb-4">

<h3 className="fs-1 fw-bold">Category Section</h3>
<label htmlFor="category-select" className="form-label   fs-4 font-monospace">
Select a category: 
</label>

    <select id="category-select"
        name="category"
         defaultValue=""
        onChange={handleCategoryChange}
        className="form-select">

        <option value="">Choose a category</option>
        <option value="/electronics">Electronics</option>
        <option value="/furniture">Furniture</option>
        <option value="/services"> Services</option> 
        
    </select>

</div>
</div>
</div>
    </div></>);

};
export default Category;
import { useNavigate, useLocation } from 'react-router-dom'
import { useState } from 'react'
import { Form, Button, FormControl } from 'react-bootstrap'

function Search() {
    const [keyword, setKeyword] = useState('')
    const navigate = useNavigate()
    const location = useLocation()

    const submitHandler = (e) => {
        e.preventDefault()
        const path = location.pathname;// get current path
        if (keyword) {
            navigate(`${path}?keyword=${keyword}&page=1`)
        } else {
            navigate(location.pathname) // reload current page
        }
    }

    return (
<div className="d-flex justify-content-center mt-4">

    <Form className="d-flex" onSubmit={submitHandler}>
      <FormControl
        type="search"
        placeholder="Search"
        className="me-2 w-50"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      <Button type="submit" variant="outline-warning">
        <b>Search</b>
      </Button>
    </Form>
</div>

       
    )
}

export default Search;

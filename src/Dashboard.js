import {Link} from 'react-router-dom'
import { useParams, useLocation } from 'react-router-dom';
const App = () =>{
    let params = useParams();
    let {search} = useLocation();
    let querypara = new URLSearchParams(search);
    return (
        <div>
            <center>
                <h3>Welcome to Dashboard {params.name}</h3> <br/>
                <h3>{querypara.get('name')}</h3> <br/>
                <h3>{querypara.get('age')}</h3> <br/>
                <Link to="/">Back to Home</Link>

            </center>
        </div>
    )
}
export default App;
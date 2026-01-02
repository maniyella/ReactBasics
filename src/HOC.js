import React from "react";
const HOC = (Component) => {
    return (
        class extends React.Component {
            state = {
                auth : true
            }
            render() {
                return (
                    <div>
                        <h1>HOC</h1>
                       {this.state.auth ? <Component name="Sruthi"/> : <h1>Please Login</h1>}
                    </div>
                )
            }
                
        }
    )
}
export default HOC;
import React from "react";

import EmployeeForm from "../components/EmployeeForm";
import EmployeeList from "../components/EmployeeList";

function EmployeePage({
    refresh,
    setRefresh
}) {

    return (

        <div>

            <EmployeeForm
                refresh={refresh}
                setRefresh={setRefresh}
            />

            <br />

            <EmployeeList refresh={refresh} />

        </div>

    );
}

export default EmployeePage;
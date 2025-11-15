import Add from "../Add/Add";
import Temperatures from "../Temperatures/Temperatures";
import Timer from "../Timer/Timer";
import Counter from "../Counter/Counter";

import './components.css'


const Components = () => {
  return (
    <>

      {/* Main container */}
      <div className="background-container">
        <div className="component-container">
          {/* Grid layout: Counter + Add */}
          <div className="lineOf_CAT">

            {/* Counter and Timer group */}
            <div className="counter">
              <Counter name="" value={0} />
              <Timer />
            </div>

            {/* Add Component */}
            <div className="forAdd">
              <Add aValue={0} bValue={0} />
            </div>
          </div>

          {/* Temperature Component */}
          <Temperatures />
        </div>
      </div>
    </>
  );
};

export default Components;

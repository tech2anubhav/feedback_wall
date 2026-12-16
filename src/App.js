import "./App.css";
import { auth } from "./firebase.config";
import { signInWithEmailAndPassword } from "firebase/auth";
import { getDatabase, ref, onValue } from "firebase/database";
import { useEffect, useRef, useState } from "react";
import bg from "./bg.jpeg";
// import logo from "./logo.png";

// Random array for the initial shuffle
const randomArr = [
  22, 28, 18, 29, 1, 4, 26, 9, 23, 3, 0, 12, 7, 2, 21, 15, 17, 6, 5, 16, 27, 19,
  8, 11, 10, 24, 14, 25, 13, 20,
];

// Updated getPositions for 3 in a row and 11 in a column
const getPositions = (length = 30) =>
  Array.from({ length }).map((_, index) => {
    const row = Math.floor(index / 3); // Calculate the row (0 to 10)
    const col = index % 3; // Calculate the column (0 to 2)

    // Calculate left and top positions
    const left = col * 360; // Left position (3 divs per row, 360px per div)
    const top = row * 175; // Top position (11 divs per column, 175px per div)

    return { left, top };
  });

const positions = getPositions();

function App() {
  const [data, setData] = useState([]);
  const [newImage, setNewImage] = useState(null);

  const dlRef = useRef(0);
  const intervalRef = useRef(null);

  const handleResponse = (res) => {
    if (res && Object.keys(res).length) {
      const keys = Object.keys(res);
      const tempData = [];

      const keysToUse = keys.length > 30 ? keys.slice(-30) : keys; // Only take 30 items

      keysToUse.forEach((key) => {
        tempData.push(res[key]);
      });

      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        dlRef.current = tempData.length - 1;
        setData(tempData.slice(0, dlRef.current));
        dlRef.current++;
      }

      if (
        (dlRef.current || tempData.length === 1) &&
        dlRef.current < tempData.length
      ) {
        setNewImage({
          ...tempData[dlRef.current],
          position: { left: 367.5, top: 900 },
        });
        let count = 0;
        intervalRef.current = setInterval(() => {
          if (++count === 5) {
            setNewImage((prev) => ({
              ...prev,
              position: {
                top: positions[randomArr[dlRef.current]].top + 150,
                left: positions[randomArr[dlRef.current]].left,
              },
            }));
          } else if (count === 7) {
            setNewImage(null);
            setData(tempData);
            dlRef.current = tempData.length;
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
        }, 1000);
      } else {
        setData(tempData);
        dlRef.current = tempData.length;
      }
    }
  };

  async function fetchData() {
    try {
      const res = await signInWithEmailAndPassword(
        auth,
        "anubhavfirebase@gmail.com",
        "Anubhav@123#"
      );
      if (res) {
        const db = getDatabase();
        const data = ref(db, "users/");
        onValue(data, (snapshot) => {
          const res = snapshot.val();
          handleResponse(res);
        });
      }
    } catch (err) {
      throw err;
    }
  }

  useEffect(() => {
    fetchData();
  }, []); // eslint-disable-line

  return (
    <div
      style={{
        width: 1080,
        height: 1920,
        display: "flex",
        flexWrap: "wrap",
        position: "relative", // Main container relative positioning
        backgroundImage: `url(${bg})`,
        backgroundColor: "#fff",
        backdropFilter: "blur(10px)",
        boxShadow: "0 4px 6px rgba(0, 0, 0, 0.1)",
      }}
    >
      {/* <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          alignItems: "center",
          height: 100,
          width: "100%",
          position: "absolute",
          right: 0,
          top: 0,
        }}
      >
        <img style={{ maxHeight: "100%" }} src={logo} alt="" />
      </div> */}
      {newImage && (
        <div
          style={{
            transition: "all ease-out 2s",
            height: 175, // Height for each div (11 rows)
            width: 360, // Width for each div (3 columns)
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            position: "absolute", // Absolute positioning inside relative container
            ...newImage.position,
            // background: "#000",
            zIndex: 2,
          }}
        >
          <div
            style={{
              width: 350, // Adjusted inner width (360 - 10px for padding)
              height: 165, // Adjusted inner height (175 - 10px for padding)
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              alignItems: "flex-start",
              padding: "5px", // Added padding to inner div for spacing
              position: "relative",
            }}
          >
            <div
              style={{
                width: 100,
                height: 100,
                position: "absolute",
                borderRadius: 20,
                overflow: "hidden",
                zIndex: 1,
              }}
            >
              <img
                style={{
                  maxWidth: "100%",
                  maxHeight: "100%",
                  borderRadius: 20,
                }}
                src={newImage.image}
                alt="logo"
              />
            </div>
            <div
              style={{
                color: "#fff",
                padding: 5,
                fontSize: 16,
                borderRadius: 20,
                width: 270,
                height: 100,
                position: "absolute",
                left: 20,
                top: 20,
                border: "1px solid #fff",
              }}
            >
              <span
                style={{
                  width: "calc(100% - 68px)",
                  height: "calc(100% - 5px)",
                  display: "flex",
                  marginLeft: 84,
                  marginTop: 5,
                  overflow: "hidden",
                }}
              >
                {newImage.text}
              </span>
            </div>
          </div>
        </div>
      )}
      <div style={{ width: "100%", height: 440 }}></div>
      {randomArr.map((randomNo, index) => {
        return (
          <div
            key={index}
            style={{
              height: 120, // Height for each div (11 rows)
              width: 345, // Width for each div (3 columns)
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              position: "absolute", // Absolute positioning inside relative container
              top: positions[randomNo].top + 100,
              left: positions[randomNo].left,
            }}
          >
            {!!data[index] && (
              <div
                style={{
                  width: 345, // Adjusted inner width (360 - 10px for padding)
                  height: 10, // Adjusted inner height (175 - 10px for padding)
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  alignItems: "flex-start",
                  padding: "5px", // Added padding to inner div for spacing
                  position: "relative",
                }}
              >
                <div
                  style={{
                    width: 100,
                    height: 160,
                    position: "absolute",
                    borderRadius: 20,
                    overflow: "hidden",
                    zIndex: 1,
                    // borderBottomLeftRadius: 0,
                    // borderBottomRightRadius: 0,
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  <img
                    style={{
                      maxWidth: "100%",
                      maxHeight: "100%",
                      borderRadius: 20,
                      // borderBottomLeftRadius: 0,
                      // borderBottomRightRadius: 0,
                    }}
                    src={data[index].image}
                    alt="logo"
                  />
                  {/* <div
                    style={{
                      height: "20%",
                      maxWidth: "80%",
                      background: "#000",
                      display: "flex",
                      justifyContent: "flexstart",
                      flexDirection: "column",
                      alignItems: "flex-start",
                    }}
                  >
                    <span
                      style={{
                        color: "#fff",
                        fontSize: 12,
                        textTransform: "capitalize",
                        width: "100%",
                        textAlign: "center",
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {data[index].name}
                    </span>
                    <img
                      style={{
                        height: 16,
                        maxWidth: "100%",
                      }}
                      src={data[index].sign}
                      alt="signature"
                    />
                  </div> */}
                </div>
                <div
                  style={{
                    color: "#fff",
                    padding: 5,
                    fontSize: 16,
                    borderRadius: 20,
                    width: 270,
                    height: 100,
                    position: "absolute",
                    left: 20,
                    top: 20,
                    border: "1px solid #fff",
                  }}
                >
                  <span
                    style={{
                      width: "calc(100% - 68px)",
                      height: "calc(100% - 5px)",
                      display: "flex",
                      marginLeft: 84,
                      marginTop: 5,
                      overflow: "hidden",
                    }}
                  >
                    {data[index].text}
                  </span>
                </div>
              </div>
            )}
          </div>
        );
      })}
      <div
        style={{
          height: 25,
          display: "flex",
          justifyContent: "flex-start",
          alignItems: "center",
          color: "#fff",
          position: "absolute",
          right: 0,
          bottom: 0,
        }}
      >
        FEEDBACK WALL
      </div>
    </div>
  );
}

export default App;

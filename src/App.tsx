import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import "./App.css";
import Cell from "./components/Cell";

type CellInfo = {
  id: string;
  text: string | number;
  correctIndex: number;
  position: { row: number; col: number };
  isBlank: boolean;
};

const blankCellId = "blank Cell Id here";

function App() {
  const [boardConfig, setBoardConfig] = useState({ cols: 4, rows: 4 });

  const [boardState, setBoardState] = useState<Record<string, CellInfo>>({});

  const boardLayout = useMemo(() => {
    const list: CellInfo[][] = [];
    let correctIndex = 1;
    for (let row = 0; row < boardConfig.rows; row++) {
      if (!list[row]) {
        list[row] = [];
      }
      for (let col = 0; col < boardConfig.cols; col++) {
        const isBlank =
          row === boardConfig.rows - 1 && col === boardConfig.cols - 1;
        list[row][col] = {
          id: isBlank ? blankCellId : `${row}-${col}`,
          text: correctIndex,
          correctIndex: correctIndex,
          position: { row, col },
          isBlank,
        };
        correctIndex++;
      }
    }
    return list;
  }, [boardConfig]);

  const layoutById = useMemo(() => {
    return boardLayout.reduce(
      (all, rows) => {
        rows.forEach((row) => {
          all[row.id] = row;
        });
        return all;
      },
      {} as Record<string, CellInfo>,
    );
  }, [boardLayout]);

  useEffect(() => {
    if (layoutById) {
      setBoardState(layoutById);
    }
  }, [layoutById]);

  const onSwaggCell = () => {
    setBoardState({});
  };

  const onMove = useCallback(
    (direction: "up" | "down" | "left" | "right") => {
      console.log("direction", direction);
      setBoardState((state) => {
        const cell = state[blankCellId];

        const swagPos = { ...cell.position };
        if (direction === "up" && swagPos.row > 0) {
          swagPos.row--;
        }
        if (direction === "down" && swagPos.row < boardConfig.rows - 1) {
          swagPos.row++;
        }
        if (direction === "left" && swagPos.col > 0) {
          swagPos.col--;
        }
        if (direction === "right" && swagPos.col < boardConfig.cols - 1) {
          swagPos.col++;
        }
        const swagCell = Object.values(state).find(
          (item) =>
            item.position.col === swagPos.col &&
            item.position.row === swagPos.row,
        );
        if (swagCell) {
          return {
            ...state,
            [swagCell.id]: {
              ...swagCell,
              position: { ...cell.position },
            },
            [blankCellId]: {
              ...cell,
              position: swagPos,
            },
          };
        }
        return state;
      });
    },
    [boardConfig.cols, boardConfig.rows],
  );

  useEffect(() => {
    const onPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowUp") onMove("down");
      if (e.key === "ArrowDown") onMove("up");
      if (e.key === "ArrowLeft") onMove("right");
      if (e.key === "ArrowRight") onMove("left");
    };

    document.addEventListener("keydown", onPress);
    return () => {
      document.removeEventListener("keydown", onPress);
    };
  }, [onMove]);

  return (
    <div>
      <div className="container mx-auto">
        <h1 className="text-3xl font-bold text-purple-700">Sliding Puzzle</h1>
      </div>
      <div className="container mx-auto flex items-center justify-center">
        <div className="relative w-80 bg-gray-600 h-80">
          {Object.values(boardState).map((item) => (
            <div
              key={item.id}
              className="duration-300 absolute"
              style={{
                top: item.position.row * 80,
                left: item.position.col * 80,
              }}
            >
              <Cell isBlank={item.isBlank}>{item.text}</Cell>
            </div>
          ))}
          {/* {boardLayout.map((row, index) => { */}
          {/*   return ( */}
          {/*     <div className="flex" key={index}> */}
          {/*       {row.map((col) => { */}
          {/*         return ( */}
          {/*           <Cell key={col.id} isBlank={col.isBlank}> */}
          {/*             {" "} */}
          {/*             {col.text} */}
          {/*           </Cell> */}
          {/*         ); */}
          {/*       })} */}
          {/*     </div> */}
          {/*   ); */}
          {/* })} */}
        </div>
      </div>
    </div>
  );
}

export default App;

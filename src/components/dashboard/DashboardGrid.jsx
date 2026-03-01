import {DragDropContext,Droppable,Draggable,} from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import DashboardCard from "./DashboardCard";
import { initialCards } from "../../data/dashboardCards";

export default function DashboardGrid() {

  const [cards, setCards] = useState(() => {

    const saved =
      localStorage.getItem("dashboardCards");

    return saved
      ? JSON.parse(saved)
      : initialCards;

  });

  useEffect(() => {

    localStorage.setItem(
      "dashboardCards",
      JSON.stringify(cards)
    );

  }, [cards]);

  function handleDragEnd(result) {

    if (!result.destination) return;

    const items = Array.from(cards);

    const [reordered] =
      items.splice(result.source.index, 1);

    items.splice(
      result.destination.index,
      0,
      reordered
    );

    setCards(items);
  }

  return (

    <DragDropContext onDragEnd={handleDragEnd}>

      <Droppable droppableId="cards" direction="horizontal">

        {(provided) => (

          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >

            {cards.map((card, index) => (

              <Draggable
                key={card.id}
                draggableId={card.id}
                index={index}
              >

              {(provided, snapshot) => (

  <div
    ref={provided.innerRef}
    {...provided.draggableProps}
    {...provided.dragHandleProps}

    className={`
      cursor-grab
      active:cursor-grabbing
      transition-all
      duration-200
      ${
        snapshot.isDragging
          ? "scale-105 shadow-2xl"
          : "scale-100 shadow-sm"
      }
    `}
  >

    <DashboardCard
      title={card.title}
      value={card.value}
      change={card.change}
    />

  </div>

)}

              </Draggable>

            ))}

            {provided.placeholder}

          </div>

        )}

      </Droppable>

    </DragDropContext>

  );
}
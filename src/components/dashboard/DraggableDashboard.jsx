import {DragDropContext,Droppable,Draggable,} from "@hello-pangea/dnd";
import { useState, useEffect } from "react";
import DashboardGrid from "./DashboardGrid";
import StorageChart from "../charts/StorageChart";
import FileSharingChart from "../charts/FileSharingChart";
import UsersTable from "../tables/UsersTable";
import { defaultSections }from "../../data/dashboardSections";

export default function DraggableDashboard() {

  const [sections, setSections] =
    useState(() => {

      const saved =
        localStorage.getItem("sections");

      return saved
        ? JSON.parse(saved)
        : defaultSections;

    });

  useEffect(() => {

    localStorage.setItem(
      "sections",
      JSON.stringify(sections)
    );

  }, [sections]);

  function handleDragEnd(result) {

    if (!result.destination) return;

    const items =
      Array.from(sections);

    const [reordered] =
      items.splice(result.source.index, 1);

    items.splice(
      result.destination.index,
      0,
      reordered
    );

    setSections(items);
  }

  function renderSection(type) {

    switch (type) {

      case "cards":
        return <DashboardGrid />;

      case "storage":
        return <StorageChart />;

      case "fileSharing":
        return <FileSharingChart />;

      case "users":
        return <UsersTable />;

      default:
        return null;
    }
  }

  return (

    <DragDropContext onDragEnd={handleDragEnd}>

      <Droppable droppableId="sections">

        {(provided) => (

          <div
            ref={provided.innerRef}
            {...provided.droppableProps}
            className="space-y-6"
          >

            {sections.map(
              (section, index) => (

                <Draggable
                  key={section.id}
                  draggableId={section.id}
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
          ? "scale-[1.02] shadow-2xl"
          : ""
      }
    `}
  >

    {renderSection(section.type)}

  </div>

)}
</Draggable>
    )
            )}

            {provided.placeholder}

          </div>

        )}

      </Droppable>

    </DragDropContext>

  );
}
"use client";

import { useState } from "react";

import { Accordion, Typography } from "../../baseComponents";
import { ACCORDION_CELL_TITLE } from "../../constants/mock/Accordion";
import { CardWrapperItem } from "../CardWrapperItem";

const DefaultAccordionComponent = () => {
  const [open, setOpen] = useState(true);
  return (
    <CardWrapperItem>
      <div
        style={{
          background: "#fff",
          borderRadius: "12px",
        }}
      >
        <Accordion open={open} setOpen={setOpen} title={<>AccordionStory</>}>
          Accordion
        </Accordion>
      </div>
    </CardWrapperItem>
  );
};

const CellAccordionComponent = () => {
  const [open, setOpen] = useState(false);
  return (
    <CardWrapperItem>
      <Accordion
        open={open}
        setOpen={setOpen}
        title={
          <Typography fontClass="body1Regular" tag="span">
            {ACCORDION_CELL_TITLE}
          </Typography>
        }
        variant="cell"
      >
        Accordion
      </Accordion>
    </CardWrapperItem>
  );
};

export const AccordionStory = () => <DefaultAccordionComponent />;

export const CellAccordionStory = () => <CellAccordionComponent />;

const meta = {
  title: "BaseComponents/Accordion",
  component: Accordion,
};

export default meta;

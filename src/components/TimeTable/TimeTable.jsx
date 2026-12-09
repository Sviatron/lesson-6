import { StyledItem, StyledName, StyledSmallList } from "./TimeTable.styled";
import {
  FcAutomotive,
  FcButtingIn,
  FcCalendar,
  FcMoneyTransfer,
} from "react-icons/fc";

export function Timetable({ name, location, speaker, type, time }) {
  return (
    <StyledItem>
      <StyledName>{name}</StyledName>
      <StyledSmallList>
        <li>
          <FcAutomotive /> <p>{location}</p>
        </li>
        <li>
          <FcButtingIn /> <p>{speaker}</p>
        </li>
        <li>
          <FcCalendar /> <p>{time.start}</p>
        </li>
        <li>
          <FcMoneyTransfer /> <p>{type}</p>
        </li>
      </StyledSmallList>
    </StyledItem>
  );
}

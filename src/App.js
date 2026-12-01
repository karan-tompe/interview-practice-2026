import logo from "./logo.svg";
import "./App.css";
// import lazy from "react";
// import SingleCounter from "./components/counter_file/SingleCounter";
import DualCounter from "./components/counter_file/DualCounter";
import FilterData from "./components/searchFilter/FilterData";
// import Debouncing from "./components/debouncing/Debouncing";
import HOCComp from "./components/hoccomp/HOCComp";
import HOCCounter from "./components/hoccomp/HOCCounter";
import HOCData from "./components/hoccomp/HOCData";
import { Suspense, lazy } from "react";
import Home from "./components/lazyLoadoing/Home";
import HelpHome from "./components/helperFun/HelpHome";
import Family from "./components/recursion/Family";
import Functions from "./components/zomato/Functions";
import SearchHome from "./components/search/SearchHome";
import ArrayFilter from "./components/search/ArrayFilter";
import { ContextHome } from "./components/contrxtapi/ContextHome";
import DropDown from "./components/dropdown/DropDown";
// import Interview from "./interview/interview";
import { Provider } from "react-redux";
// import Store from "./redux/store/Store";
import Index from "./otp/index";
// import Counter from "./newreact/Counter";
import ListRender from "./newreact/ListRender";
import ApiCalling from "./newreact/ApiCalling";
import StopWatch from "./newreact/StopWatch";
import Counter from "./24012026/counter/Counter";
import ApiFetching from "./24012026/ApiFetch/ApiFetching";
import Timer from "./24012026/timer/Timer";
import Otp from "./24012026/otpFile/Otp";
import TwoInput from "./24012026/inputOptm/TwoInput";
import Debouncing from "./24012026/debouncing/Debouncing";
import Throttling from "./24012026/debouncing/Throttling";
import Pagination from "./24012026/pagination/Pagination";
import VirtualizedComments from "./24012026/virtualizatio/VirtualizedComments ";
import VirtualizationPart2 from "./24012026/virtualizatio/VirtualizationPart2";
import CrudOps from "./24012026/CRUD/CrudOps";
import PaginationPart2 from "./24012026/pagination/PaginationPart2";
import TimerPart2 from "./24012026/timer/TimerPart2";
import Interview from "./interviewfile/Interview";
import Store from "./24012026/redux/store/Store";
import ReduxIndex from "./24012026/redux/ReduxIndex";
import UserThunkRedux from "./24012026/redux/UserThunkRedux";
import AlbumThunk from "./24012026/redux/AlbumThunk";
import CounterIndex from "./24012026/redux/CounterIndex";
import AlbumPagination from "./24012026/pagination/AlbumPagination";
import DeboPractice from "./24012026/debouncing/DeboPractice.js";
import Throttling2 from "./24012026/debouncing/Throttling2";
import CrudOps2 from "./24012026/CRUD/CrudOps2";
// import Parent from "./24012026/WiproInterview/Parent";
import DeboPracticeWithCustomFun from "./24012026/debouncing/DeboPracticeWithCustomFun";
import ThrotPractice from "./24012026/debouncing/ThrotPractice";
import CRUDPractice from "./24012026/CRUD/CRUDPractice";
import ThunkPractice from "./24012026/redux/ThunkPractice";
import TimerPractice from "./24012026/timer/TimerPractice";
import PracticePagination from "./24012026/pagination/PracticePagination";
import PracticeCounter from "./24012026/counter/PracticeCounter";
import Calculator from "./24012026/calculator/Calculator";
import SortFilter from "./24012026/ApiFetch/SortFilter";
import SortPractice from "./24012026/ApiFetch/SortPractice";
import Parent from "./24012026/Memoization/Usecallback";
import Usecallback from "./24012026/Memoization/Usecallback";
import UseMemo from "./24012026/Memoization/UseMemo";
import Main from "./24012026/Memoization/Main";
import ParentComp from "./24012026/Memoization/practiceMemo/ParentComp";
import PracticeCalculator from "./24012026/calculator/PracticeCalculator";
import LikeButton from "./24012026/likeButton/LikeButton";
import Comments from "./24012026/Comment/Comments";

function App() {
  return (
    // <Provider store={Store}>
    //   <div className="App">
    //     {/* <SingleCounter /> */}
    //     {/* <DualCounter /> */}
    //     {/* <FilterData /> */}
    //     {/* <Debouncing /> */}
    //     {/* <HOCCounter /> */}
    //     {/* <HOCData /> */}
    //     {/* 299kb 2.06s */}
    //     {/* <Interview /> */}
    //     {/* <Index /> */}

    //     {/* <Home /> */}
    //     {/* <HelpHome /> */}
    //     {/* <Family /> */}
    //     {/* <Functions /> */}
    //     {/* <SearchHome /> */}
    //     {/* <ArrayFilter />
    //   <ContextHome />y */}
    //     {/* <DropDown /> */}

    //     {/* // new react folder */}
    //     {/* <Counter/> */}
    //     {/* <ListRender /> */}
    //     {/* <ApiCalling /> */}
    //     {/* <StopWatch /> */}
    //   </div>
    // </Provider>
    <div className="App">
      {/* <Counter /> */}
      {/* <ApiFetching /> */}
      {/* <Timer /> */}
      {/* <StopWatch /> */}
      {/* <Otp /> */}
      {/* <TwoInput /> */}
      {/* <Debouncing /> */}
      {/* <Throttling /> */}
      {/* <Pagination /> */}
      {/* <VirtualizedComments /> */}
      {/* <VirtualizationPart2 /> */}
      {/* <CrudOps /> */}
      {/* <PaginationPart2 /> */}
      {/* <TimerPart2 /> */}
      {/* <Interview /> */}

      <Provider store={Store}>
        {/* <ReduxIndex /> */}
        {/* <UserThunkRedux /> */}
        {/* <AlbumThunk /> */}
        {/* <CounterIndex /> */}
        {/* <AlbumPagination /> */}
        {/* <Throttling2 /> */}
        {/* <CrudOps2 /> */}
        {/* <Parent /> */}
        {/* <DeboPracticeWithCustomFun /> */}
        {/* <DeboPractice /> */}
        <ThrotPractice />
        {/* <CRUDPractice /> */}
        {/* <ThunkPractice /> */}
        {/* <TimerPractice /> */}
        {/* <PracticePagination /> */}
        {/* <PracticeCounter /> */}
        {/* <LikeButton /> */}
        {/* <Calculator /> */}
        {/* <SortFilter /> */}
      </Provider>

      {/* <SortPractice /> */}
      {/* <Usecallback /> */}
      {/* <UseMemo /> */}
      {/* <ParentComp /> */}
      {/* <Main /> */}
      {/* <PracticeCalculator /> */}
      {/* <Comments /> */}
    </div>
  );
}

export default App;

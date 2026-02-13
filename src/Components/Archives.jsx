


import React from "react";
import snapshot from "../assets/lat-1200x400.jpg";

function Archives() { 
  return (
    <div className="archives-wrapper">
      <div className="archives-container">

        {/* LEFT */}
        <div className="archives-left">
          <h2 className="archives-heading">Archives</h2>

          <select className="archives-dropdown">
            <option>Select Month</option>
          </select>

          <div className="archives-calendar">
            <div className="archives-month">September 2020</div>

            <div className="archives-days archives-header">
              <div>M</div><div>T</div><div>W</div><div>T</div>
              <div>F</div><div>S</div><div>S</div>
            </div>

            <div className="archives-days">
              <div></div><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div>
              <div>7</div><div>8</div><div>9</div><div>10</div><div>11</div><div>12</div><div>13</div>
              <div>14</div><div>15</div><div>16</div><div>17</div><div>18</div><div>19</div><div>20</div>
              <div>21</div><div>22</div><div>23</div><div>24</div><div>25</div><div>26</div><div>27</div>
              <div>28</div><div>29</div><div>30</div>
            </div>
          </div>

          <h2 className="archives-heading archives-search-title">Search Me</h2>

          <div className="archives-search-box">
            <input type="text" placeholder="Search..." />
            <button>Search</button>
          </div>
        </div>

        {/* RIGHT */}
        <div className="archives-right">
          <h2 className="archives-heading">Snapshots</h2>
          <div className="archives-image-box">
            <img src={snapshot} alt="Snapshot" />
          </div>
        </div>

      </div>

      <style>{`
        .archives-wrapper{
          background:#355679;
          width:100%;
          padding:25px 40px;
          box-sizing:border-box;
          // font-family:"Trebuchet MS",sans-serif;
          font-family: 'Open Sans', sans-serif;
          color:#fff;
        }

        .archives-container{
          display:flex;
          gap:30px;
          max-width:1200px;
          margin:0 auto;
          width:100%;
        }

        .archives-left{
          flex:1;
          min-width:0;
          border-right:1px dotted rgba(255,255,255,0.4);
          padding-right:30px;
        }

        .archives-right{
          flex:1;
          min-width:0;
          padding-left:30px;
        }

        .archives-heading{
          font-size:24px;
          margin-bottom:15px;
          font-weight:500;
        }

        .archives-dropdown{
          width:100%;
          padding:8px;
          font-size:14px;
          margin-bottom:20px;
          border:none;
        }

        .archives-calendar{
          border:1px solid rgba(255,255,255,0.4);
          margin-bottom:40px;
        }

        .archives-month{
          text-align:center;
          padding:8px;
          font-weight:600;
          border-bottom:1px solid rgba(255,255,255,0.4);
        }

        .archives-days{
          display:grid;
          grid-template-columns:repeat(7,1fr);
          text-align:center;
        }

        .archives-days div{
          padding:8px 0;
          border:1px solid rgba(255,255,255,0.2);
          font-size:14px;
        }

        .archives-header div{
          font-weight:600;
          background:rgba(255,255,255,0.05);
        }

        .archives-search-title{
          margin-top:30px;
        }

        .archives-search-box{
          display:flex;
          max-width:320px;
          width:100%;
        }

        .archives-search-box input{
          flex:1;
          padding:10px;
          border:none;
          border-radius:25px 0 0 25px;
          outline:none;
          font-size:14px;
        }

        .archives-search-box button{
          padding:10px 22px;
          border:none;
          background:#f5a623;
          color:#fff;
          font-size:14px;
          border-radius:0 25px 25px 0;
          cursor:pointer;
        }

        .archives-image-box img{
          width:100%;
          max-width:600px;
          height:auto;
          display:block;
        }

        /* RESPONSIVE */
        @media(max-width:992px){
          .archives-container{
            flex-direction:column;
          }
          .archives-left{
            border-right:none;
            padding-right:0;
            border-bottom:1px dotted rgba(255,255,255,0.4);
            padding-bottom:30px;
          }
          .archives-right{
            padding-left:0;
            padding-top:30px;
          }
        }

        @media(max-width:600px){
          .archives-wrapper{
            padding:20px 15px;
          }
          .archives-heading{
            font-size:20px;
          }
        }
      `}</style>
    </div>
  );
}

export default Archives;

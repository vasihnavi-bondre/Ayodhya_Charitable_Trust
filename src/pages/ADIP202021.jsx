import React from "react";

function ADIP202021() {
  return (
    <div className="wrapper">
      <div className="container">

        <h1 className="title">(ADIP) 2020–21</h1>
        <p className="subtitle">
          List of beneficiaries – Scheme of Assistance to Disabled for purchase/fitting of Aids/Appliances (ADIP) 2020-21
        </p>

        <h3 className="totalAmount">Total Amount</h3>

        <div className="tableWrapper">
          <table>
            <thead>
              <tr>
                <th colSpan="7" className="tableHeading">
                  List of beneficiaries – “Scheme of Assistance to Disabled for purchase/fitting of Aids/Appliances to be furnished to Ministry of Social Justice & Empowerment – 2020-21
                </th>
              </tr>
              <tr>
                <th>Type of Aid</th>
                <th>Male</th>
                <th>Female</th>
                <th>Total no. of beneficiaries</th>
                <th>Camp Activities</th>
                <th>Non-Camp Activities</th>
                <th>Total Amount</th>
              </tr>
            </thead>

            <tbody>
              <tr>
                <td className="link">Hearing Aid</td>
                <td>67</td><td>46</td><td>113</td>
                <td>306500</td><td>114500</td><td>421000</td>
              </tr>
              <tr>
                <td className="link">Angle India Online Daisy Player</td>
                <td>12</td><td>3</td><td>15</td>
                <td>93450</td><td>46725</td><td>140175</td>
              </tr>
              <tr>
                <td className="link">Tricycles</td>
                <td>17</td><td>4</td><td>21</td>
                <td>112000</td><td>5600</td><td>117600</td>
              </tr>
              <tr>
                <td className="link">Wheel Chairs</td>
                <td>4</td><td>2</td><td>6</td>
                <td>32500</td><td>6500</td><td>39000</td>
              </tr>
              <tr>
                <td className="link">Calipers</td>
                <td>13</td><td>9</td><td>22</td>
                <td>104500</td><td>65500</td><td>170000</td>
              </tr>
              <tr>
                <td className="link">Spinal Brace</td>
                <td>0</td><td>2</td><td>2</td>
                <td>0</td><td>20000</td><td>20000</td>
              </tr>
              <tr>
                <td className="link">Moulded Shoes</td>
                <td>5</td><td>3</td><td>8</td>
                <td>49000</td><td>29400</td><td>78400</td>
              </tr>
              <tr>
                <td className="link">Crutches</td>
                <td>3</td><td>1</td><td>4</td>
                <td>5400</td><td>1800</td><td>7200</td>
              </tr>
              <tr>
                <td className="link">Walker</td>
                <td>0</td><td>2</td><td>2</td>
                <td>3000</td><td>0</td><td>3000</td>
              </tr>
              <tr>
                <td className="link">Surgical shoes</td>
                <td>1</td><td>1</td><td>2</td>
                <td>5800</td><td>5800</td><td>11600</td>
              </tr>
              <tr>
                <td className="link">Corner sitting chairs</td>
                <td>0</td><td>1</td><td>1</td>
                <td>0</td><td>10000</td><td>10000</td>
              </tr>
              <tr>
                <td className="link">Stick</td>
                <td>2</td><td>0</td><td>2</td>
                <td>1600</td><td>0</td><td>1600</td>
              </tr>
              <tr>
                <td className="link">Administrative expenses</td>
                <td>0</td><td>0</td><td>0</td>
                <td>37500</td><td>18750</td><td>56250</td>
              </tr>

              <tr className="totalRow">
                <td>Total</td>
                <td>124</td><td>74</td><td>198</td>
                <td>751250</td><td>324575</td><td>1075825</td>
              </tr>
            </tbody>
          </table>
        </div>

      </div>

      <style>{`
        .wrapper{
          background:#f5f5f5;
          padding:30px 40px;
          font-family: Arial, Helvetica, sans-serif;
          color:#333;
        }

        .container{
          max-width:1200px;
          margin:auto;
        }

        .title{
          font-size:28px;
          color:#2b4c7e;
          margin-bottom:8px;
        }

        .subtitle{
          font-size:16px;
          margin-bottom:20px;
          color:#555;
        }

        .totalAmount{
          font-size:18px;
          margin-bottom:10px;
          font-weight:600;
        }

        .tableWrapper{
          overflow-x:auto;
          background:#fff;
          border:1px solid #ddd;
        }

        table{
          width:100%;
          border-collapse:collapse;
          min-width:1000px;
        }

        th, td{
          border:1px solid #ddd;
          padding:10px;
          font-size:14px;
          text-align:center;
        }

        th{
          background:#f0f0f0;
          font-weight:600;
        }

        .tableHeading{
          background:#f9f9f9;
          font-size:14px;
          font-weight:600;
          text-align:center;
        }

        .link{
          color:#1a4dd9;
          text-align:left;
          cursor:pointer;
        }

        .totalRow{
          font-weight:700;
          background:#fafafa;
        }

        @media(max-width:768px){
          .wrapper{
            padding:20px;
          }
          .title{
            font-size:22px;
          }
          .subtitle{
            font-size:14px;
          }
        }

      `}</style>
    </div>
  );
}

export default ADIP202021;

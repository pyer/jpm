package ab.jpm;

//import java.util.Properties;
import nut.annotations.Test;
//import org.postgresql.Driver;
//import java.sql.*;
//
import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.ResultSet;
import java.sql.Statement;
import java.sql.SQLException;


public class PostgresqlTest
{

    @Test
    public void testConnection() throws SQLException, ClassNotFoundException
    {
        Class.forName("org.postgresql.Driver");
        String url = "jdbc:postgresql://127.0.0.1:5432/jpm";
        Connection conn = DriverManager.getConnection(url, "jpm", "jpm");
        nut.Assert.assertNotNull(conn);
        conn.close();
    }

    @Test
    public void testSimpleQuery() throws SQLException, ClassNotFoundException
    {
        Class.forName("org.postgresql.Driver");
        String url = "jdbc:postgresql://127.0.0.1:5432/jpm";
        Connection conn = DriverManager.getConnection(url, "jpm", "jpm");
        nut.Assert.assertNotNull(conn);

        Statement st = conn.createStatement();
        ResultSet rs = st.executeQuery("SELECT NOW()");
        nut.Assert.assertNotNull(rs);
//        nut.Assert.assertNotNull(rs.first());
        nut.Assert.assertTrue(rs.next());
//        nut.Assert.assertEqual(rs.size(),1);
        /*
while (rs.next()) {
    System.out.print("Column 1 returned ");
    System.out.println(rs.getString(1));
}
*/
        rs.close();
        st.close();
        conn.close();
    }






/*
Statement st = conn.createStatement();
ResultSet rs = st.executeQuery("SELECT * FROM mytable WHERE columnfoo = 500");
while (rs.next()) {
    System.out.print("Column 1 returned ");
    System.out.println(rs.getString(1));
}
rs.close();
st.close();

    @Test
    public void testPrintStream()
    {
        PrintStream output = new PrintStream(new ByteArrayOutputStream(), true, UTF_8);
        JpLoggerConfiguration config = new JpLoggerConfiguration();
        JpAppender appender = new JpAppender(config);
        nut.Assert.assertNotSame(output, appender.getStream());
        appender.setStream(output);
        nut.Assert.assertSame(output, appender.getStream());
    }
*/

}

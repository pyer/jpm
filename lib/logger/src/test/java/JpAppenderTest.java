
package ab.jpm.logger;

import java.io.ByteArrayOutputStream;
import java.io.PrintStream;
import java.util.Properties;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.slf4j.event.Level;

import nut.annotations.Test;

import static java.nio.charset.StandardCharsets.UTF_8;

public class JpAppenderTest
{

    private class CapturedStream extends PrintStream
    {
      private final ByteArrayOutputStream test;

      private CapturedStream()
      {
        super(new ByteArrayOutputStream(), true, UTF_8);
        test = (ByteArrayOutputStream)super.out;
      }

      @Override
      public String toString()
      {
        return new String(test.toByteArray());
      }
    }

    @Test(enabled=true)
    public void testJpLogFormat()
    {
        Properties props = new Properties();
        props.setProperty(JpAppender.ZONEID_KEY, "UTC");
        JpLoggerConfiguration config = new JpLoggerConfiguration(props);
        JpLoggerFactory factory = new JpLoggerFactory(config);
        CapturedStream output = new CapturedStream();
        JpAppender appender = (JpAppender)factory.getJpLogger("ROOT").getAppender();
        appender.setStream(output);
        JpLogger logger = factory.getJpLogger("ab.jpm.logger.LogTest");

        String threadName = "tname";
        // Feb 17th, 2020 at 19:11:35 UTC (with 563 millis)
        long timestamp = 1581966695563L;
        appender.emit(logger, Level.INFO, timestamp, threadName, null, "testing:{},{}", "test log", "format");
        nut.Assert.assertEquals(output.toString(),"2020-02-17 19:11:35.563:INFO :ajl.LogTest:tname: testing:test log,format\n");
    }

//    @Test(expectedExceptions = IllegalArgumentException.class)
    @Test
    public void testCircularThrowable()
    {
        JpLoggerConfiguration config = new JpLoggerConfiguration();
        JpLoggerFactory factory = new JpLoggerFactory(config);
        CapturedStream output = new CapturedStream();
        JpAppender appender = new JpAppender(config);
        appender.setStream(output);
        JpLogger logger = factory.getJpLogger("ab.jpm.logger.LogTest");

        // Build an exception with circular refs.
        IllegalArgumentException commonCause = new IllegalArgumentException();
        Throwable thrown = new Throwable(commonCause);
        RuntimeException suppressed = new RuntimeException(thrown);
        thrown.addSuppressed(suppressed);

        appender.emit(logger, Level.INFO, System.currentTimeMillis(), "tname", thrown, "the message");
        nut.Assert.assertTrue(output.toString().contains("CIRCULAR REFERENCE"));
    }

    @Test
    public void testCondensedNames()
    {
        Properties props = new Properties();
        props.setProperty(JpAppender.NAME_CONDENSE_KEY, "false");
        JpLoggerConfiguration config = new JpLoggerConfiguration(props);
        JpAppender appender = new JpAppender(config);
        nut.Assert.assertFalse(appender.isCondensedNames());

        // Default value
        config = new JpLoggerConfiguration();
        appender = new JpAppender(config);
        nut.Assert.assertTrue(appender.isCondensedNames());
    }

    @Test
    public void testEscapedMessages()
    {
        Properties props = new Properties();
        props.setProperty(JpAppender.MESSAGE_ESCAPE_KEY, "false");
        JpLoggerConfiguration config = new JpLoggerConfiguration(props);
        JpAppender appender = new JpAppender(config);
        nut.Assert.assertFalse(appender.isEscapedMessages());

        // Default value
        config = new JpLoggerConfiguration();
        appender = new JpAppender(config);
        nut.Assert.assertTrue(appender.isEscapedMessages());
    }

    @Test
    public void testMessageAlignColumn()
    {
        Properties props = new Properties();
        props.setProperty(JpAppender.MESSAGE_ALIGN_KEY, "42");
        JpLoggerConfiguration config = new JpLoggerConfiguration(props);
        JpAppender appender = new JpAppender(config);
        nut.Assert.assertEquals(appender.getMessageAlignColumn(), 42);

        // Default value
        config = new JpLoggerConfiguration();
        appender = new JpAppender(config);
        nut.Assert.assertEquals(appender.getMessageAlignColumn(), 0);
    }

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

}

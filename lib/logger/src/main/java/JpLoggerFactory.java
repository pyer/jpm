
package ab.jpm.logger;
// Example: private static final Logger LOG = LoggerFactory.getLogger(Server.class);

import java.util.Objects;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

import org.slf4j.ILoggerFactory;
import org.slf4j.Logger;
import org.slf4j.event.Level;

public class JpLoggerFactory implements ILoggerFactory
{
    private final JpLoggerConfiguration configuration;
    private final ConcurrentMap<String, JpLogger> loggerMap;

    public JpLoggerFactory(JpLoggerConfiguration config)
    {
        configuration = Objects.requireNonNull(config, "JpLoggerConfiguration");
        loggerMap = new ConcurrentHashMap<>();
        JpAppender appender = new JpAppender(configuration);
    }

    /**
     * Get a {@link JpLogger} instance, creating if not yet existing.
     *
     * @param name the name of the logger
     * @return the JpLogger instance
     */
    public JpLogger getJpLogger(String name)
    {
        return loggerMap.computeIfAbsent(name, this::createLogger);
    }

    /**
     * Main interface for {@link ILoggerFactory}
     *
     * @param name the name of the logger
     * @return the Slf4j Logger
     */
    @Override
    public Logger getLogger(String name)
    {
        return getJpLogger(name);
    }

    private JpLogger createLogger(String name)
    {
        JpAppender appender = new JpAppender(this.configuration);
        Level level = this.configuration.getLevel(name);
        boolean hideStacks = this.configuration.getHideStacks(name);
        return new JpLogger(this, name, appender, level, hideStacks);
    }
}

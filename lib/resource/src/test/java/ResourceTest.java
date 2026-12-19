package ab.jpm.resource;

/*
public class Resource
    public Resource(Path path)
    public boolean exists()
    public Path getPath()
    public URI getURI()
    public String getName()
    public String getFileName()
    public boolean isDirectory()
    public boolean isReadable()
    public Instant lastModified()
    public long length()
    public boolean equals(Object obj)
    public int hashCode()
    public String toString()

*/
import java.net.URI;
import java.net.URISyntaxException;
import java.nio.file.Path;
import java.nio.file.Paths;

import java.util.Properties;

import nut.annotations.Test;
import static nut.Assert.*;

public class ResourceTest
{

    @Test
    public void testResourceExists()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        Path path = Paths.get(baseDir + "/src/test/resources/resource.txt");
        Resource resource = new Resource(path);
        assertNotNull(resource);
        assertTrue(resource.exists());
        assertTrue(resource.isReadable());
        assertEquals(resource.getPath(), path);
    }

    @Test
    public void testResourceDoNotExists()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        Path path = Paths.get(baseDir + "/src/test/resources/unknown.txt");
        Resource resource = new Resource(path);
        assertFalse(resource.exists());
        assertFalse(resource.isReadable());
        assertEquals(resource.getPath(), path);
    }

    @Test
    public void testResourceIsADirectory()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        Path path = Paths.get(baseDir + "/src/test/resources");
        Resource resource = new Resource(path);
        assertTrue(resource.exists());
        assertTrue(resource.isDirectory());
    }

    @Test
    public void testResourceURI() throws URISyntaxException
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        String name = baseDir + "/src/test/resources/resource.txt";
        Path path = Paths.get(name);
        Resource resource = new Resource(path);
        assertEquals(resource.getName(), name);
        assertEquals(resource.getFileName(), "resource.txt");
        assertEquals(resource.getURI(), new URI("file", null, name, null));
    }

    @Test
    public void testResourceLastModified()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        String name = baseDir + "/src/test/resources/resource.txt";
        Path path = Paths.get(name);
        Resource resource = new Resource(path);
        assertEquals(resource.lastModified().getEpochSecond(), 1797691441);
    }

    @Test
    public void testResourceLength()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        String name = baseDir + "/src/test/resources/resource.txt";
        Path path = Paths.get(name);
        Resource resource = new Resource(path);
        assertEquals(resource.length(), 21);
    }

    @Test
    public void testResourceHashCode()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        String name = baseDir + "/src/test/resources/resource.txt";
        Path path = Paths.get(name);
        Resource resource = new Resource(path);
        assertEquals(resource.hashCode(), 1659193317);
    }

    @Test
    public void testResourceToString()
    {
        String baseDir = System.getProperty("nut.basedir", ".");
        String name = baseDir + "/src/test/resources/resource.txt";
        Path path = Paths.get(name);
        Resource resource = new Resource(path);
        assertEquals(resource.toString(), "file://" + name);
    }

}
